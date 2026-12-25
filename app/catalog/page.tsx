import type { Metadata } from "next";
import CatalogClient from "@/components/CatalogClient";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = {
  title: "Catalog & Search — Paper & Ink",
  description: "Search and filter the Paper & Ink catalog by category, price, rating and availability.",
  alternates: { canonical: "/catalog" },
  openGraph: {
    title: "Catalog & Search — Paper & Ink",
    description: "Search and filter the Paper & Ink catalog by category, price, rating and availability.",
    url: "/catalog",
    images: [{ url: "/covers/answer-faster-stay-human.png", width: 1600, height: 2560, alt: "Cover of Answer Faster, Stay Human by Mohamed Issaoui" }],
  },
};

export default function CatalogPage() {
  return (
    <>
      <CatalogClient />
      <ComingSoon />
    </>
  );
}
