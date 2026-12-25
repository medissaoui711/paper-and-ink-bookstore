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
  metadataBase: new URL("https://paper-and-ink-bookstore.vercel.app"),
  title: "Paper & Ink — Books Worth Your Evening",
  description:
    "Paper & Ink publishes practical AI guides and ebooks in English, honestly described. Start with Answer Faster, Stay Human by Mohamed Issaoui.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Paper & Ink — Books Worth Your Evening",
    description:
      "Practical AI guides and ebooks in English, honestly described. Start with Answer Faster, Stay Human by Mohamed Issaoui.",
    url: "/",
    siteName: "Paper & Ink",
    type: "website",
    images: [
      {
        url: "/covers/answer-faster-stay-human.png",
        width: 1600,
        height: 2560,
        alt: "Cover of Answer Faster, Stay Human by Mohamed Issaoui",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Paper & Ink — Books Worth Your Evening",
    description:
      "Practical AI guides and ebooks in English, honestly described.",
    images: ["/covers/answer-faster-stay-human.png"],
  },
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
