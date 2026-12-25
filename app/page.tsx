import Link from "next/link";
import HomePicks from "@/components/HomePicks";
import ComingSoon from "@/components/ComingSoon";

export default function HomePage() {
  return (
    <>
      <div className="hero">
        <div>
          <p className="eyebrow">Featured ebook · Practical AI Guides</p>
          <h1>Your next book starts here.</h1>
          <p>
            Fiction, ideas, history and memoirs — honestly described, delivered
            fast, paid for at your door. No accounts, no noise, just books worth
            your evening.
          </p>
          <p>
            <Link className="btn" href="/catalog" style={{ display: "inline-block" }}>
              Browse the catalog
            </Link>
          </p>
        </div>
        <Link href="/books/answer-faster-stay-human" aria-label="Answer Faster, Stay Human by Mohamed Issaoui — featured ebook">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="cover-img hero-book"
            src="/covers/answer-faster-stay-human.png"
            alt="Cover of Answer Faster, Stay Human by Mohamed Issaoui"
          />
        </Link>
      </div>

      <section aria-label="This week's picks">
        <div className="sec-head">
          <h2>This week&apos;s picks</h2>
          <Link href="/catalog" style={{ color: "var(--primary)", fontWeight: 700 }}>
            View all →
          </Link>
        </div>
        <HomePicks />
      </section>

      <ComingSoon />

      <section>
        <div className="quote">
          <p>
            “A reader lives a thousand lives before he dies. The man who never
            reads lives only one.”
          </p>
          <small>Quote of the week</small>
        </div>
      </section>
    </>
  );
}
