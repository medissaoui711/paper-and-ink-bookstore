/**
 * Storage for the Book 2 validation gate (download counter + waitlist).
 *
 * Production: Upstash Redis REST (Vercel KV) when KV_REST_API_URL /
 * KV_REST_API_TOKEN (or UPSTASH_REDIS_REST_URL / _TOKEN) are set.
 * Local development fallback: a JSON file under .data/ — this does NOT
 * persist on Vercel's serverless filesystem, so production counting
 * requires the Redis env vars. The UI never claims otherwise.
 */
import { promises as fs } from "fs";
import path from "path";

/**
 * The Vercel Upstash integration provisioned for this project exposes a
 * single prefixed connection string (PAPER_AND_INK_BOOKSTORE_REDIS_URL,
 * rediss://default:<token>@<host>:6379) instead of KV_REST_API_* vars.
 * Upstash serves its REST API on the same host and the connection
 * password is the REST token, so derive both from that URL when the
 * explicit REST vars are absent.
 */
function deriveRest(): { url?: string; token?: string } {
  const conn =
    process.env.PAPER_AND_INK_BOOKSTORE_REDIS_URL ||
    process.env.REDIS_URL ||
    process.env.KV_URL;
  if (!conn) return {};
  try {
    const u = new URL(conn);
    if (!u.hostname || !u.password) return {};
    return {
      url: `https://${u.hostname}`,
      token: decodeURIComponent(u.password),
    };
  } catch {
    return {};
  }
}
const derived = deriveRest();
const REDIS_URL =
  process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || derived.url;
const REDIS_TOKEN =
  process.env.KV_REST_API_TOKEN ||
  process.env.UPSTASH_REDIS_REST_TOKEN ||
  derived.token;

export const gateStorageMode = REDIS_URL && REDIS_TOKEN ? "redis" : "file";

async function redis(command: (string | number)[]): Promise<unknown> {
  const res = await fetch(REDIS_URL as string, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${REDIS_TOKEN}`,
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
