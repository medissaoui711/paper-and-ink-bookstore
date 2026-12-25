import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import type { ReactNode } from "react";
import Header from "@/components/Header";
import { CartProvider } from "@/lib/cart";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-fraunces",
});

export const metadata: Metadata = {
  title: "Paper & Ink — Books Worth Your Evening",
  description:
    "Paper & Ink is an English-language online bookstore: fiction, ideas, history and memoirs, honestly described, fast delivery, cash on delivery.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={`${inter.variable} ${fraunces.variable}`}>
      <body>
        <CartProvider>
          <Header />
          <main className="wrap">{children}</main>
          <footer>
            Paper &amp; Ink · An English-language bookstore — fast delivery ·
            cash on delivery · easy returns
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}
