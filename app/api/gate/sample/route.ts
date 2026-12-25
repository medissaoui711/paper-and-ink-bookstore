import { SAMPLE_PDF_BASE64 } from "@/lib/gate-assets";

/** Serves the free diagnostic PDF (embedded asset, see lib/gate-assets.ts). */
export function GET() {
  return new Response(Buffer.from(SAMPLE_PDF_BASE64, "base64"), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition":
        'attachment; filename="why-is-nobody-replying-diagnostic.pdf"',
      "Cache-Control": "public, max-age=3600",
    },
  });
}
