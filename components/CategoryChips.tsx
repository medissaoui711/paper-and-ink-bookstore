"use client";

import { CATEGORIES } from "@/lib/books";

export default function CategoryChips({
  active,
  onSelect,
}: {
  active: string;
  onSelect: (category: string) => void;
}) {
  return (
    <div className="chips" role="group" aria-label="Categories">
      {CATEGORIES.map((c) => (
        <button
          key={c}
          type="button"
          className="chip"
          aria-pressed={c === active}
          onClick={() => onSelect(c)}
        >
          {c}
        </button>
      ))}
    </div>
  );
}
