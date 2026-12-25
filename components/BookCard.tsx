import Link from "next/link";
import { money, STOCK_TEXT, type Book } from "@/lib/books";
import AddToCartButton from "./AddToCartButton";

export default function BookCard({ book }: { book: Book }) {
  return (
    <article className="card">
      <Link href={`/books/${book.slug}`}>
        <div className={`cover ${book.coverClass}`}>
          <span>{book.title}</span>
          <small>{book.author}</small>
        </div>
      </Link>
      <h3>
        <Link href={`/books/${book.slug}`}>{book.title}</Link>
      </h3>
      <p className="author">
        {book.author} · {book.category} · {book.year}
      </p>
      <p className="stars" aria-label={`Rated ${book.stars} out of 5`}>
        {"★".repeat(book.stars)}
        {"☆".repeat(5 - book.stars)}
      </p>
      <p className={`stock ${book.stock}`}>{STOCK_TEXT[book.stock]}</p>
      <div className="row">
        <span className="price">
          {money(book.price)}{" "}
          {book.oldPrice > 0 && <s>{money(book.oldPrice)}</s>}
        </span>
        {book.oldPrice > 0 && (
          <span className="badge">
            Save {Math.round((1 - book.price / book.oldPrice) * 100)}%
          </span>
        )}
      </div>
      <AddToCartButton book={book} />
    </article>
  );
}
