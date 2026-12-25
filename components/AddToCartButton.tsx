"use client";

import { useCart } from "@/lib/cart";
import type { Book } from "@/lib/books";

export default function AddToCartButton({ book, qty = 1 }: { book: Book; qty?: number }) {
  const { addToCart } = useCart();
  const out = book.stock === "out";
  return (
    <button
      type="button"
      className="btn"
      disabled={out}
      onClick={() => addToCart(book.id, qty)}
    >
      {out ? "Out of stock" : "Add to cart"}
    </button>
  );
}
