import { COVER_WEBP_BASE64 } from "@/lib/gate-assets";

/** Serves the chosen Book 2 cover (embedded asset, see lib/gate-assets.ts). */
export function GET() {
  return new Response(Buffer.from(COVER_WEBP_BASE64, "base64"), {
    headers: {
      "Content-Type": "image/webp",
      "Cache-Control": "public, max-age=86400, immutable",
    },
  });
}
