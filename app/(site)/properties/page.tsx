import Link from "next/link";
import { Suspense } from "react";
import PropertyCard from "@/components/PropertyCard";
import PropertyFilters from "@/components/PropertyFilters";
import Reveal from "@/components/Reveal";
import { getProperties } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function PropertiesPage({
  searchParams,
}: {
  searchParams: {
    status?: string;
    tag?: string;
    borough?: string;
    beds?: string;
    price?: string;
    sort?: string;
  };
}) {
  const status =
    searchParams.status === "sale" || searchParams.status === "rent"
      ? searchParams.status
      : undefined;
  const tag = searchParams.tag?.trim() || undefined;
  const borough = searchParams.borough?.trim() || undefined;
  const minBeds = Number(searchParams.beds) || undefined;

  // price param looks like "1000000-3000000" or "6000000-"
  let minPrice: number | undefined;
  let maxPrice: number | undefined;
  if (searchParams.price) {
    const [min, max] = searchParams.price.split("-");
    minPrice = Number(min) || undefined;
    maxPrice = Number(max) || undefined;
  }

  const sort =
    searchParams.sort === "price-asc" || searchParams.sort === "price-desc"
      ? searchParams.sort
      : undefined;

  const properties = await getProperties({
    status,
    tag,
    borough,
    minBeds,
    minPrice,
    maxPrice,
    sort,
  });

  return (
    <div className="mx-auto max-w-7xl px-6 pt-28 pb-16 md:pt-36 md:pb-24">
      {/* Results header */}
      <Reveal>
        <h1 className="font-serif text-5xl md:text-6xl">
          {properties.length} Result{properties.length === 1 ? "" : "s"}{" "}
          <span className="text-lg text-sand align-middle">
            in {borough ?? "Trinidad & Tobago"}
          </span>
        </h1>
      </Reveal>

      {/* Filters */}
      <div className="mt-10">
        <Suspense fallback={null}>
          <PropertyFilters />
        </Suspense>
      </div>

      {/* Active tag filter */}
      {tag && (
        <div className="mt-6 flex items-center gap-3">
          <span className="text-xs uppercase tracking-widest2 text-sand">
            Filtered by tag:
          </span>
          <span className="chip rounded-full border-bronze text-bronze">
            {tag}
          </span>
          <Link
            href="/properties"
            className="link-underline text-xs uppercase tracking-widest2 text-sand"
          >
            Clear ✕
          </Link>
        </div>
      )}

      {properties.length > 0 ? (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {properties.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 120}>
              <PropertyCard property={p} />
            </Reveal>
          ))}
        </div>
      ) : (
        <p className="mt-16 text-sand">
          No properties match these filters right now.{" "}
          <Link href="/properties" className="text-bronze hover:underline">
            See all listings
          </Link>{" "}
          or{" "}
          <Link href="/contact" className="text-bronze hover:underline">
            tell David what you&apos;re looking for
          </Link>
          .
        </p>
      )}
    </div>
  );
}
