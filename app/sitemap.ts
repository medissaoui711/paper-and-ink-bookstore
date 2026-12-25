import type { MetadataRoute } from "next";
import { BOOKS } from "@/lib/books";

const BASE = "https://paper-and-ink-bookstore.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE}/catalog`, changeFrequency: "weekly", priority: 0.9 },
    {
      url: `${BASE}/sample/priced-to-be-chosen`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...BOOKS.map((b) => ({
      url: `${BASE}/books/${b.slug}`,
      changeFrequency: "monthly" as const,
      priority: b.slug === "answer-faster-stay-human" ? 0.95 : 0.6,
    })),
  ];
}
