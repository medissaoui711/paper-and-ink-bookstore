import type { Metadata } from "next";
import CartClient from "@/components/CartClient";

export const metadata: Metadata = {
  title: "Your cart — Paper & Ink",
  description: "Review your Paper & Ink cart and place a cash-on-delivery order.",
};

export default function CartPage() {
  return (
    <section>
      <div className="sec-head">
        <h2>Your cart</h2>
      </div>
      <CartClient />
    </section>
  );
}
