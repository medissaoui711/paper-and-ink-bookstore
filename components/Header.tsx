"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";

export default function Header() {
  const { count } = useCart();
  return (
    <header>
      <div className="wrap bar">
        <Link className="logo" href="/">
          Paper <span>&amp; Ink</span>
        </Link>
        <nav aria-label="Main navigation">
          <Link href="/">Home</Link>
          <Link href="/catalog">Catalog &amp; Search</Link>
        </nav>
        <Link className="cart-link" href="/cart">
          Cart · <b>{count}</b>
        </Link>
      </div>
    </header>
  );
}
