"use client";
import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Search,
  ShoppingBasket,
  SlidersHorizontal,
} from "lucide-react";
import { formatDemoPrice, products, type CatalogueItem } from "@/lib/data";
import { useCart } from "./cart-provider";
export function CatalogueBrowser({
  category,
  group,
}: {
  category?: CatalogueItem["category"] | CatalogueItem["category"][];
  group?: string;
}) {
  const [query, setQuery] = useState("");
  const [size, setSize] = useState("All");
  const [sort, setSort] = useState("featured");
  const { add } = useCart();
  const base = useMemo(
    () =>
      products.filter(
        (p) =>
          (!category ||
            (Array.isArray(category)
              ? category.includes(p.category)
              : p.category === category)) &&
          (!group || p.group === group),
      ),
    [category, group],
  );
  const sizes = ["All", ...new Set(base.map((p) => p.size))];
  const shown = useMemo(
    () =>
      base
        .filter(
          (p) =>
            (size === "All" || p.size === size) &&
            `${p.name} ${p.group} ${p.description}`
              .toLowerCase()
              .includes(query.toLowerCase()),
        )
        .sort((a, b) =>
          sort === "low"
            ? a.price - b.price
            : sort === "high"
              ? b.price - a.price
              : a.name.localeCompare(b.name),
        ),
    [base, query, size, sort],
  );
  return (
    <>
      <div className="catalogue-tools">
        <label>
          <Search />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search this collection"
          />
        </label>
        <div className="size-pills">
          <SlidersHorizontal />
          {sizes.map((x) => (
            <button
              className={size === x ? "active" : ""}
              onClick={() => setSize(x)}
              key={x}
            >
              {x}
            </button>
          ))}
        </div>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          aria-label="Sort products"
        >
          <option value="featured">Sort: Name</option>
          <option value="low">Price: Low to high</option>
          <option value="high">Price: High to low</option>
        </select>
      </div>
      <div className="results-line">
        <b>{shown.length} items</b>
        <span>Indicative SSP pricing · confirmed before dispatch</span>
      </div>
      {shown.length ? (
        <div className="product-grid rich-grid">
          {shown.map((p) => (
            <article className="product-card" key={p.slug}>
              <Link href={`/products/${p.slug}`} className="product-img">
                <Image fill src={p.image} alt={p.name} />
                <span>{p.status}</span>
                <small className="size-tag">{p.size}</small>
              </Link>
              <div>
                <small>
                  {p.category} · {p.group.replaceAll("-", " ")}
                </small>
                <h3>
                  <Link href={`/products/${p.slug}`}>{p.name}</Link>
                </h3>
                <p>{p.description}</p>
                <div className="price-line">
                  <span>
                    <small>Indicative price</small>
                    <b>{formatDemoPrice(p.price)}</b> / {p.unit}
                  </span>
                  <button
                    onClick={() => add(p)}
                    aria-label={`Add ${p.name} to basket`}
                  >
                    <ShoppingBasket />
                  </button>
                </div>
                <Link className="view-product" href={`/products/${p.slug}`}>
                  View details <ArrowRight />
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <Search />
          <h3>No matching farm products</h3>
          <p>Try another size or search term.</p>
        </div>
      )}
    </>
  );
}
