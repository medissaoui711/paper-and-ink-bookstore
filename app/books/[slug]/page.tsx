import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BookActions from "@/components/BookActions";
import BookCard from "@/components/BookCard";
import ComingSoon from "@/components/ComingSoon";
import { BOOKS, getBookBySlug, money, STOCK_TEXT } from "@/lib/books";

export function generateStaticParams() {
  return BOOKS.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const book = getBookBySlug(slug);
  if (!book) return { title: "Book not found — Paper & Ink" };
  return {
    title: `${book.title} by ${book.author} — Paper & Ink`,
    description: book.description,
    alternates: { canonical: `/books/${book.slug}` },
    openGraph: {
      title: `${book.title} by ${book.author} — Paper & Ink`,
      description: book.description,
      url: `/books/${book.slug}`,
      type: "book",
      ...(book.coverImage
        ? { images: [{ url: book.coverImage, width: 1600, height: 2560, alt: `Cover of ${book.title} by ${book.author}` }] }
        : {}),
    },
  };
}

export default async function BookPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const book = getBookBySlug(slug);
  if (!book) notFound();

  const related = BOOKS.filter((x) => x.category === book.category && x.id !== book.id);

  return (
    <>
      <div className="book-layout">
        {book.coverImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="cover-img" src={book.coverImage} alt={`Cover of ${book.title} by ${book.author}`} />
        ) : (
          <div className={`cover ${book.coverClass}`}>
            <span style={{ fontSize: 34 }}>{book.title}</span>
            <small>{book.author}</small>
          </div>
        )}
        <div>
          <p className="eyebrow">{book.category}</p>
          <h1 style={{ fontSize: 42 }}>{book.title}</h1>
          <p className="author" style={{ fontSize: 18 }}>
            by {book.author}
          </p>
          {book.stars > 0 && (
            <p className="stars" aria-label={`Rated ${book.stars} out of 5`}>
              {"★".repeat(book.stars)}
              {"☆".repeat(5 - book.stars)}
            </p>
          )}
          <p>{book.description}</p>
          <div className="meta">
            <div>
              <b>Pages</b>
              {book.pages}
            </div>
            <div>
              <b>First published</b>
              {book.year}
            </div>
            <div>
              <b>Publisher</b>
              {book.publisher}
            </div>
            {book.format && (
              <div>
                <b>Format</b>
                {book.format}
              </div>
            )}
            <div>
              <b>Availability</b>
              <span className={`stock ${book.stock}`}>{book.availability ?? STOCK_TEXT[book.stock]}</span>
            </div>
          </div>
          <p className="price" style={{ fontSize: 30 }}>
            {money(book.price)}{" "}
            {book.oldPrice > 0 && (
              <>
                <s>{money(book.oldPrice)}</s>{" "}
                <span className="badge">
                  {book.badge ?? `Save ${Math.round((1 - book.price / book.oldPrice) * 100)}%`}
                </span>
              </>
            )}
          </p>
          <BookActions book={book} />
          {book.sampleUrl && (
            <p>
              <a className="btn btn-ghost" href={book.sampleUrl}>
                Download free sample (Chapter 1)
              </a>
            </p>
          )}
          {book.format && (
            <p className="author">
              Checkout is being set up — no payment is taken yet. Add it to
              your cart or read the free sample meanwhile.
            </p>
          )}
        </div>
      </div>

      {book.contents && (
        <section>
          <div className="sec-head">
            <h2>What&apos;s inside</h2>
          </div>
          <ul>
            {book.contents.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      )}

      {book.authorBio && (
        <section>
          <div className="sec-head">
            <h2>About the author</h2>
          </div>
          {book.authorBio.map((para) => (
            <p key={para.slice(0, 32)}>{para}</p>
          ))}
        </section>
      )}

      {book.slug === "answer-faster-stay-human" && <ComingSoon />}

      {related.length > 0 && (
        <section>
          <div className="sec-head">
            <h2>More {book.category.toLowerCase()}</h2>
          </div>
          <div className="grid">
            {related.map((b) => (
              <BookCard key={b.id} book={b} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
