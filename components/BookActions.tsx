"use client";

import Link from "next/link";
import { useState } from "react";
import type { Book } from "@/lib/books";
import AddToCartButton from "./AddToCartButton";

export default function BookActions({ book }: { book: Book }) {
  const [qty, setQty] = useState(1);
  return (
    <>
      <div className="qty">
        <span style={{ fontWeight: 600 }}>Quantity</span>
        <button
          type="button"
          aria-label="Decrease quantity"
          onClick={() => setQty((q) => Math.max(1, q - 1))}
        >
          −
        </button>
        <output>{qty}</output>
        <button
          type="button"
          aria-label="Increase quantity"
          onClick={() => setQty((q) => Math.min(10, q + 1))}
        >
          +
        </button>
      </div>
      <p>
        <AddToCartButton book={book} qty={qty} />{" "}
        <Link className="btn btn-ghost" href="/cart" style={{ display: "inline-block" }}>
          Go to cart
        </Link>
      </p>
    </>
  );
}
