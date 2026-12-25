import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BookActions from "@/components/BookActions";
import BookCard from "@/components/BookCard";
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
        <div className={`cover ${book.coverClass}`}>
          <span style={{ fontSize: 34 }}>{book.title}</span>
          <small>{book.author}</small>
        </div>
        <div>
          <p className="eyebrow">{book.category}</p>
          <h1 style={{ fontSize: 42 }}>{book.title}</h1>
          <p className="author" style={{ fontSize: 18 }}>
            by {book.author}
          </p>
          <p className="stars" aria-label={`Rated ${book.stars} out of 5`}>
            {"★".repeat(book.stars)}
            {"☆".repeat(5 - book.stars)}
          </p>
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
            <div>
              <b>Availability</b>
              <span className={`stock ${book.stock}`}>{STOCK_TEXT[book.stock]}</span>
            </div>
          </div>
          <p className="price" style={{ fontSize: 30 }}>
            {money(book.price)}{" "}
            {book.oldPrice > 0 && (
              <>
                <s>{money(book.oldPrice)}</s>{" "}
                <span className="badge">
                  Save {Math.round((1 - book.price / book.oldPrice) * 100)}%
                </span>
              </>
            )}
          </p>
          <BookActions book={book} />
        </div>
      </div>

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
