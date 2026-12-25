"use client";

/**
 * Cart page (Phase 1).
 *
 * HONEST STATUS: there is no server yet. Submitting the order form only
 * shows a front-end confirmation and clears the local cart — nothing is
 * sent anywhere and no order is recorded. Phase 2 wires this form to a
 * real orders API with server-side price and stock checks.
 */

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { getBookById, money } from "@/lib/books";
import { useCart } from "@/lib/cart";

const FREE_DELIVERY_FROM = 50;
const DELIVERY_FEE = 5;

export default function CartClient() {
  const { lines, setQty, removeLine, clearCart } = useCart();
  const [confirmation, setConfirmation] = useState<string>("");

  const items = lines
    .map((line) => ({ line, book: getBookById(line.id) }))
    .filter((x) => x.book !== undefined);

  if (items.length === 0 && !confirmation) {
    return (
      <div className="empty">
        <p>Your cart is empty</p>
        <p>Every great library starts with a single book.</p>
        <p>
          <Link className="btn" href="/catalog" style={{ display: "inline-block" }}>
            Browse the catalog
          </Link>
        </p>
      </div>
    );
  }

  const subtotal = items.reduce((s, x) => s + x.book!.price * x.line.qty, 0);
  const delivery = subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;
  const total = subtotal + delivery;

  function placeOrder(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const name = String(new FormData(e.currentTarget).get("name") ?? "").trim();
    // Front-end only confirmation (see honest-status note above).
    setConfirmation(
      `Thank you, ${name}. Your order of ${money(total)} is confirmed. Pay in cash when it arrives.`,
    );
    clearCart();
  }

  if (confirmation) {
    return (
      <div className="confirm" role="status">
        <b>{confirmation}</b>
        <p style={{ marginBlockEnd: 0 }}>
          <Link href="/catalog" style={{ textDecoration: "underline", fontWeight: 700 }}>
            Continue browsing
          </Link>
        </p>
      </div>
    );
  }

  return (
    <div className="cart-layout">
      <div>
        {items.map(({ line, book }) => (
          <div className="line" key={line.id}>
            <div className={`cover ${book!.coverClass}`}>
              <span>{book!.title}</span>
            </div>
            <div style={{ flex: 1 }}>
              <h3>
                <Link href={`/books/${book!.slug}`}>{book!.title}</Link>
              </h3>
              <p className="author">{book!.author}</p>
              <p className="price">{money(book!.price * line.qty)}</p>
              <button type="button" className="remove" onClick={() => removeLine(line.id)}>
                Remove
              </button>
            </div>
            <div className="qty" style={{ margin: 0 }}>
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQty(line.id, line.qty - 1)}
              >
                −
              </button>
              <output>{line.qty}</output>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQty(line.id, line.qty + 1)}
              >
                +
              </button>
            </div>
          </div>
        ))}
      </div>

      <aside className="summary" aria-label="Order summary">
        <h2>Order summary</h2>
        <div className="sum-row">
          <span>Subtotal</span>
          <span>{money(subtotal)}</span>
        </div>
        <div className="sum-row">
          <span>Delivery</span>
          <span className={delivery ? "" : "free"}>
            {delivery ? money(delivery) : "Free"}
          </span>
        </div>
        {delivery > 0 && (
          <p className="note">
            Add {money(FREE_DELIVERY_FROM - subtotal)} more for free delivery.
          </p>
        )}
        <div className="sum-row total">
          <span>Total</span>
          <span>{money(total)}</span>
        </div>

        <form onSubmit={placeOrder} style={{ marginBlockStart: 20 }}>
          <div className="field">
            <label htmlFor="name">Full name</label>
            <input id="name" name="name" type="text" required autoComplete="name" />
          </div>
          <div className="field">
            <label htmlFor="phone">Phone number</label>
            <input id="phone" name="phone" type="tel" required autoComplete="tel" />
          </div>
          <div className="field">
            <label htmlFor="address">Delivery address</label>
            <input
              id="address"
              name="address"
              type="text"
              required
              autoComplete="street-address"
            />
          </div>
          <button type="submit" className="btn">
            Place order — cash on delivery
          </button>
          <p className="note">You pay when your books arrive. No card needed.</p>
        </form>
      </aside>
    </div>
  );
}
