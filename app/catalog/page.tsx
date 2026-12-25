import type { Metadata } from "next";
import CatalogClient from "@/components/CatalogClient";

export const metadata: Metadata = {
  title: "Catalog & Search — Paper & Ink",
  description: "Search and filter the Paper & Ink catalog by category, price, rating and availability.",
};

export default function CatalogPage() {
  return <CatalogClient />;
}
