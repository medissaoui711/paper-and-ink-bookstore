import Link from "next/link";

/**
 * Honest "coming soon" teaser for Book 2. The book is in preparation and
 * is NOT for sale; this links to the free diagnostic + waitlist gate page.
 */
export default function ComingSoon() {
  return (
    <section aria-label="Coming soon">
      <div className="sec-head">
        <h2>Coming soon</h2>
        <span className="badge">In preparation</span>
      </div>
      <div className="coming-soon">
        <Link href="/sample/priced-to-be-chosen" aria-label="Priced to Be Chosen — free diagnostic and waitlist">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="cover-img coming-soon-cover"
            src="/api/gate/cover"
            alt="Cover of Priced to Be Chosen by Mohamed Issaoui — an empty message bubble on deep burgundy"
            width={640}
            height={1024}
          />
        </Link>
        <div>
          <p className="eyebrow">Practical AI Guides · Coming soon</p>
          <h3 className="coming-soon-title">Priced to Be Chosen</h3>
          <p className="author">by Mohamed Issaoui</p>
          <p>
            Price your work. Write proposals clients answer. Our next guide
            diagnoses why freelance proposals get silence and how to price
            after platform fees. It is in preparation — not for sale yet.
            Planned launch price <strong>$24</strong> (regular $29).
          </p>
          <p>
            <Link className="btn" href="/sample/priced-to-be-chosen" style={{ display: "inline-block" }}>
              Read the free diagnostic &amp; join the waitlist
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
