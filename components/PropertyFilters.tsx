"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { BOROUGHS } from "@/lib/boroughs";

const selectClass =
  "appearance-none rounded-full bg-coal border border-cream/15 pl-5 pr-10 py-3 text-sm text-cream cursor-pointer focus:outline-none focus:border-bronze transition-colors";

function Chevron() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-sand"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export default function PropertyFilters() {
  const router = useRouter();
  const params = useSearchParams();

  function setParam(key: string, value: string) {
    const next = new URLSearchParams(params.toString());
    if (value) {
      next.set(key, value);
    } else {
      next.delete(key);
    }
    const qs = next.toString();
    router.push(qs ? `/properties?${qs}` : "/properties");
  }

  return (
    <div className="flex flex-wrap gap-3">
      {/* Location (Trinidad boroughs) */}
      <div className="relative">
        <select
          aria-label="Location"
          value={params.get("borough") ?? ""}
          onChange={(e) => setParam("borough", e.target.value)}
          className={selectClass}
        >
          <option value="">All Locations</option>
          {BOROUGHS.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
        <Chevron />
      </div>

      {/* Price */}
      <div className="relative">
        <select
          aria-label="Price"
          value={params.get("price") ?? ""}
          onChange={(e) => setParam("price", e.target.value)}
          className={selectClass}
        >
          <option value="">Any Price</option>
          <option value="0-1000000">Under TT$1M</option>
          <option value="1000000-3000000">TT$1M – TT$3M</option>
          <option value="3000000-6000000">TT$3M – TT$6M</option>
          <option value="6000000-">TT$6M +</option>
        </select>
        <Chevron />
      </div>

      {/* Beds */}
      <div className="relative">
        <select
          aria-label="Bedrooms"
          value={params.get("beds") ?? ""}
          onChange={(e) => setParam("beds", e.target.value)}
          className={selectClass}
        >
          <option value="">Any Beds</option>
          <option value="1">1+ Beds</option>
          <option value="2">2+ Beds</option>
          <option value="3">3+ Beds</option>
          <option value="4">4+ Beds</option>
        </select>
        <Chevron />
      </div>

      {/* Type */}
      <div className="relative">
        <select
          aria-label="Listing type"
          value={params.get("status") ?? ""}
          onChange={(e) => setParam("status", e.target.value)}
          className={selectClass}
        >
          <option value="">All Types</option>
          <option value="sale">For Sale</option>
          <option value="rent">For Rent</option>
        </select>
        <Chevron />
      </div>

      {/* Sort */}
      <div className="relative ml-auto">
        <select
          aria-label="Sort"
          value={params.get("sort") ?? ""}
          onChange={(e) => setParam("sort", e.target.value)}
          className={selectClass}
        >
          <option value="">Sort by: Newest</option>
          <option value="price-asc">Sort by: Price (Low to High)</option>
          <option value="price-desc">Sort by: Price (High to Low)</option>
        </select>
        <Chevron />
      </div>
    </div>
  );
}
