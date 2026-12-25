/**
 * Storage for the Book 2 validation gate (download counter + waitlist).
 *
 * Production: Redis via the connection string the Vercel Upstash
 * integration provisioned for this project
 * (PAPER_AND_INK_BOOKSTORE_REDIS_URL, rediss://default:<pass>@<host>:6379),
 * spoken over the native RESP protocol with a minimal client below —
 * no extra dependency. If KV_REST_API_URL / KV_REST_API_TOKEN (or the
 * UPSTASH_REDIS_REST_* pair) are set instead, the REST API is used.
 * Verified 2026-12-26: the connection password is NOT accepted as a
 * REST bearer token for this integration, hence the native protocol.
 *
 * Local development fallback: a JSON file under .data/ — this does NOT
 * persist on Vercel's serverless filesystem, so production counting
 * requires the Redis env vars. The UI never claims otherwise.
 */
import { promises as fs } from "fs";
import path from "path";
import net from "net";
import tls from "tls";

const CONN =
  process.env.PAPER_AND_INK_BOOKSTORE_REDIS_URL ||
  process.env.REDIS_URL ||
  process.env.KV_URL;
const REST_URL =
  process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const REST_TOKEN =
  process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

export const gateStorageMode =
  CONN || (REST_URL && REST_TOKEN) ? "redis" : "file";

function encodeCommand(parts: (string | number)[]): string {
  let out = `*${parts.length}\r\n`;
  for (const p of parts) {
    const s = String(p);
    out += `$${Buffer.byteLength(s)}\r\n${s}\r\n`;
  }
  return out;
}

/** Parse one RESP reply from buf; returns [value, bytesConsumed] or null if incomplete. */
function parseReply(buf: Buffer): [unknown, number] | null {
  if (buf.length === 0) return null;
  const type = String.fromCharCode(buf[0]);
  const lineEnd = buf.indexOf("\r\n");
  if (lineEnd === -1) return null;
  const line = buf.subarray(1, lineEnd).toString();
  if (type === "+") return [line, lineEnd + 2];
  if (type === "-") throw new Error(`Redis: ${line}`);
  if (type === ":") return [Number(line), lineEnd + 2];
  if (type === "$") {
    const len = Number(line);
    if (len === -1) return [null, lineEnd + 2];
    if (buf.length < lineEnd + 2 + len + 2) return null;
    return [
      buf.subarray(lineEnd + 2, lineEnd + 2 + len).toString(),
      lineEnd + 2 + len + 2,
    ];
  }
  throw new Error(`Redis: unexpected reply type ${type}`);
}

async function redisNative(command: (string | number)[]): Promise<unknown> {
  const u = new URL(CONN as string);
  const port = Number(u.port || 6379);
  const useTls = u.protocol === "rediss:";
  const socket = useTls
    ? tls.connect({ host: u.hostname, port, servername: u.hostname })
    : net.connect({ host: u.hostname, port });
  socket.setTimeout(8000);
  try {
    await new Promise<void>((resolve, reject) => {
      socket.once(useTls ? "secureConnect" : "connect", resolve);
      socket.once("error", reject);
      socket.once("timeout", () => reject(new Error("Redis timeout")));
    });
    const commands: (string | number)[][] = [];
    if (u.password) {
      commands.push(
        u.username
          ? ["AUTH", decodeURIComponent(u.username), decodeURIComponent(u.password)]
          : ["AUTH", decodeURIComponent(u.password)],
      );
    }
    commands.push(command);
    const replies: unknown[] = [];
    let buf = Buffer.alloc(0);
    await new Promise<void>((resolve, reject) => {
      socket.on("data", (chunk: Buffer) => {
        buf = Buffer.concat([buf, chunk]);
        try {
          let parsed = parseReply(buf);
          while (parsed) {
            replies.push(parsed[0]);
            buf = buf.subarray(parsed[1]);
            if (replies.length === commands.length) return resolve();
            parsed = parseReply(buf);
          }
        } catch (e) {
          reject(e);
        }
      });
      socket.once("error", reject);
      socket.once("timeout", () => reject(new Error("Redis timeout")));
      for (const c of commands) socket.write(encodeCommand(c));
    });
    return replies[replies.length - 1];
  } finally {
    socket.destroy();
  }
}

async function redis(command: (string | number)[]): Promise<unknown> {
  if (CONN) return redisNative(command);
  const res = await fetch(REST_URL as string, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${REST_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(command),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Redis ${res.status}`);
  const data = (await res.json()) as { result: unknown };
  return data.result;
}

interface FileData {
  downloads: number;
  waitlist: { email: string; stage?: string; priceSignal?: string; at: string }[];
}
const FILE = path.join(process.cwd(), ".data", "gate.json");

async function readFile(): Promise<FileData> {
  try {
    return JSON.parse(await fs.readFile(FILE, "utf8")) as FileData;
  } catch {
    return { downloads: 0, waitlist: [] };
  }
}
async function writeFile(data: FileData): Promise<void> {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(data, null, 2));
}

export async function incrementDownloads(): Promise<number> {
  if (gateStorageMode === "redis") {
    return Number(await redis(["INCR", "gate:book2:downloads"]));
  }
  const data = await readFile();
  data.downloads += 1;
  await writeFile(data);
  return data.downloads;
}

export async function addWaitlist(entry: {
  email: string;
  stage?: string;
  priceSignal?: string;
}): Promise<{ already: boolean }> {
  const record = { ...entry, at: new Date().toISOString() };
  if (gateStorageMode === "redis") {
    const added = Number(
      await redis(["SADD", "gate:book2:waitlist-emails", entry.email]),
    );
    if (added === 1) {
      await redis(["RPUSH", "gate:book2:waitlist", JSON.stringify(record)]);
    }
    return { already: added === 0 };
  }
  const data = await readFile();
  if (data.waitlist.some((w) => w.email === entry.email)) {
    return { already: true };
  }
  data.waitlist.push(record);
  await writeFile(data);
  return { already: false };
}
