import type { Metadata } from "next";
import WaitlistForm from "@/components/WaitlistForm";

export const metadata: Metadata = {
  title: "Priced to Be Chosen — free diagnostic | Paper & Ink",
  description:
    "Why is nobody replying to your proposals? A free 15-minute diagnostic from Priced to Be Chosen, a forthcoming Paper & Ink guide on freelance pricing and proposals.",
  alternates: { canonical: "/sample/priced-to-be-chosen" },
  openGraph: {
    title: "Priced to Be Chosen — free diagnostic | Paper & Ink",
    description:
      "Why is nobody replying to your proposals? A free 15-minute diagnostic from Priced to Be Chosen, a forthcoming Paper & Ink guide on freelance pricing and proposals.",
    url: "/sample/priced-to-be-chosen",
    siteName: "Paper & Ink",
    type: "website",
    images: [
      {
        url: "/api/gate/cover",
        width: 640,
        height: 1024,
        alt: "Cover of Priced to Be Chosen by Mohamed Issaoui — an empty message bubble on deep burgundy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Priced to Be Chosen — free diagnostic | Paper & Ink",
    description:
      "Why is nobody replying to your proposals? A free 15-minute diagnostic from our forthcoming guide.",
    images: ["/api/gate/cover"],
  },
};

/**
 * Validation-gate page for Book 2. The book is in preparation and is NOT
 * a catalog product for sale; this page measures real interest (sample
 * downloads + waitlist) before the chapters are written.
 */
export default function SamplePage() {
  return (
    <main className="wrap">
      <div className="book-layout">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/api/gate/cover"
          alt="Priced to Be Chosen cover — an empty message bubble on deep burgundy"
          width={800}
          height={1280}
          className="sample-cover"
          style={{ inlineSize: "100%", blockSize: "auto", borderRadius: 12 }}
        />
        <div>
          <p className="eyebrow">Practical AI Guides · Coming soon</p>
          <h1>Priced to Be Chosen</h1>
          <p className="author">by Mohamed Issaoui</p>
          <p>
            Price your work. Write proposals clients answer. A forthcoming
            guide (80–100 pages) on diagnosing why proposals get silence,
            choosing jobs worth your Connects, pricing after platform fees,
            and reviewing your results with a tracker.
          </p>
          <p>
            <strong>Honest status:</strong> this book is in preparation. We
            are running a short validation gate first — if enough freelancers
            download the free diagnostic and join the waitlist, we write the
            full guide. Planned launch price <strong>$24</strong> (regular
            $29), final price confirmed at launch.
          </p>
          <p className="note">
            Generated with artificial intelligence and edited and approved by
            the author. Nothing here promises replies, hires, or income.
          </p>

          <h2>Free diagnostic</h2>
          <p>
            <em>Why Is Nobody Replying? A 15-Minute Proposal Diagnostic</em>{" "}
            — the three stages of silence, a review table for your last 10
            proposals, and the real cost of Connects and fees.
          </p>
          <p>
            <a className="btn" href="/api/gate/download">
              Download the free diagnostic (PDF)
            </a>
          </p>

          <h2>Join the waitlist</h2>
          <WaitlistForm />
        </div>
      </div>
    </main>
  );
}
