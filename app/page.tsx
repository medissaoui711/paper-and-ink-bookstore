import Link from "next/link";
import HomePicks from "@/components/HomePicks";

export default function HomePage() {
  return (
    <>
      <div className="hero">
        <div>
          <p className="eyebrow">Hand-picked editions</p>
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
        <div className="hero-cover" aria-hidden="true">
          <b>Season of Migration to the North</b>
          <small>Book of the week</small>
        </div>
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
