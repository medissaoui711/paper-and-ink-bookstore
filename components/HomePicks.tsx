"use client";

import { useState } from "react";
import { BOOKS } from "@/lib/books";
import BookCard from "./BookCard";
import CategoryChips from "./CategoryChips";

export default function HomePicks() {
  const [category, setCategory] = useState("All");
  const list = BOOKS.filter((b) => category === "All" || b.category === category);
  return (
    <>
      <CategoryChips active={category} onSelect={setCategory} />
      <div className="grid">
        {list.map((b) => (
          <BookCard key={b.id} book={b} />
        ))}
      </div>
    </>
  );
}
