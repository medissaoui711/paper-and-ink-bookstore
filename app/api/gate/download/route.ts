import { NextResponse } from "next/server";
import { incrementDownloads } from "@/lib/gate-store";

export const dynamic = "force-dynamic";

/** Counts the sample download, then redirects to the PDF. */
export async function GET(request: Request) {
  try {
    await incrementDownloads();
  } catch {
    // Counting must never block the reader's download.
  }
  return NextResponse.redirect(
    new URL("/api/gate/sample", request.url),
  );
}
