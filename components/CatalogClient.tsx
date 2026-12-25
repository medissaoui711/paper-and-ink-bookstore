"use client";

import { useMemo, useState } from "react";
import { BOOKS, type Book } from "@/lib/books";
import BookCard from "./BookCard";
import CategoryChips from "./CategoryChips";

type SortKey = "featured" | "price-asc" | "price-desc" | "stars" | "year-desc" | "year-asc";

const SORTERS: Partial<Record<SortKey, (x: Book, y: Book) => number>> = {
  "price-asc": (x, y) => x.price - y.price,
  "price-desc": (x, y) => y.price - x.price,
  stars: (x, y) => y.stars - x.stars,
  "year-desc": (x, y) => y.year - x.year,
  "year-asc": (x, y) => x.year - y.year,
};

export default function CatalogClient() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [maxPrice, setMaxPrice] = useState(30);
  const [minStars, setMinStars] = useState(0);
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [onlyDiscount, setOnlyDiscount] = useState(false);
  const [sort, setSort] = useState<SortKey>("featured");

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = BOOKS.filter(
      (b) =>
        (category === "All" || b.category === category) &&
        (!q ||
          b.title.toLowerCase().includes(q) ||
          b.author.toLowerCase().includes(q) ||
          b.publisher.toLowerCase().includes(q)) &&
        b.price <= maxPrice &&
        b.stars >= minStars &&
        (!onlyAvailable || b.stock !== "out") &&
        (!onlyDiscount || b.oldPrice > 0),
    );
    const sorter = SORTERS[sort];
    return sorter ? [...filtered].sort(sorter) : filtered;
  }, [category, query, maxPrice, minStars, onlyAvailable, onlyDiscount, sort]);

  function reset() {
    setCategory("All");
    setQuery("");
    setMaxPrice(30);
    setMinStars(0);
    setOnlyAvailable(false);
    setOnlyDiscount(false);
    setSort("featured");
  }

  return (
    <section>
      <div className="sec-head">
        <h2>Catalog &amp; advanced search</h2>
        <p className="count" role="status" aria-live="polite">
          {list.length ? `Showing ${list.length} of ${BOOKS.length} books` : "No results"}
        </p>
      </div>

      <CategoryChips active={category} onSelect={setCategory} />

      <div className="filters" aria-label="Search filters">
        <div className="field">
          <label htmlFor="q">Search title, author or publisher</label>
          <input
            id="q"
            type="search"
            placeholder="e.g. Mahfouz or Penguin"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="maxPrice">Maximum price</label>
          <input
            id="maxPrice"
            type="range"
            min={10}
            max={30}
            step={1}
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
          />
          <p className="note" style={{ margin: "4px 0 0" }}>
            Up to $<output>{maxPrice}</output>
          </p>
        </div>
        <div className="field">
          <label htmlFor="minStars">Minimum rating</label>
          <select
            id="minStars"
            value={minStars}
            onChange={(e) => setMinStars(Number(e.target.value))}
          >
            <option value={0}>All ratings</option>
            <option value={4}>4 stars and up</option>
            <option value={5}>5 stars only</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="sort">Sort by</label>
          <select
            id="sort"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
          >
            <option value="featured">Featured first</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="stars">Highest rated</option>
            <option value="year-desc">Newest first</option>
            <option value="year-asc">Oldest first</option>
          </select>
        </div>
        <div className="field">
          <label className="check">
            <input
              type="checkbox"
              checked={onlyAvailable}
              onChange={(e) => setOnlyAvailable(e.target.checked)}
            />{" "}
            In stock only
          </label>
          <label className="check">
            <input
              type="checkbox"
              checked={onlyDiscount}
              onChange={(e) => setOnlyDiscount(e.target.checked)}
            />{" "}
            On sale only
          </label>
        </div>
        <div className="field">
          <label aria-hidden="true">&nbsp;</label>
          <button type="button" className="btn btn-ghost" style={{ inlineSize: "100%" }} onClick={reset}>
            Reset filters
          </button>
        </div>
      </div>

      {list.length > 0 ? (
        <div className="grid">
          {list.map((b) => (
            <BookCard key={b.id} book={b} />
          ))}
        </div>
      ) : (
        <div className="empty">
          <p>No books match those filters</p>
          <p>Widen the price range or clear a filter or two.</p>
        </div>
      )}
    </section>
  );
}
