import Link from "next/link";
import type { Property } from "@/lib/types";
import { formatPrice } from "@/lib/format";

function BedIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4" aria-hidden="true">
      <path d="M3 18v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5M3 18h18M3 18v2m18-2v2M6 11V7a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4" />
    </svg>
  );
}

function BathIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4" aria-hidden="true">
      <path d="M4 12h16v2a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-2zM6 12V6a2 2 0 0 1 4 0M8 18l-1 2m9-2 1 2" />
    </svg>
  );
}

function AreaIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4" aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M9 15l6-6m0 0h-4m4 0v4" />
    </svg>
  );
}

export default function PropertyCard({ property }: { property: Property }) {
  const cover = property.images[0];
  const detailHref = `/properties/${property.id}`;

  return (
    <div className="bg-coal border border-cream/10 rounded-3xl p-3 hover:border-bronze/50 transition-colors">
      <Link href={detailHref} className="group block">
        {/* Photo */}
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
          {cover ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={cover}
              alt={property.title}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="h-full w-full bg-ink flex items-center justify-center text-sand text-sm">
              No photo yet
            </div>
          )}
          <span className="absolute top-3 left-3 rounded-full bg-ink/80 backdrop-blur px-4 py-1.5 text-[10px] uppercase tracking-widest2 text-cream">
            {property.status === "sale" ? "For Sale" : "For Rent"}
          </span>
        </div>

        {/* Spec pills */}
        <div className="mt-3 grid grid-cols-3 gap-2">
          <span className="flex items-center justify-center gap-2 rounded-xl bg-ink border border-cream/10 px-2 py-2.5 text-xs text-cream/90">
            <span className="text-sand"><BedIcon /></span>
            {property.bedrooms} Beds
          </span>
          <span className="flex items-center justify-center gap-2 rounded-xl bg-ink border border-cream/10 px-2 py-2.5 text-xs text-cream/90">
            <span className="text-sand"><BathIcon /></span>
            {property.bathrooms} Baths
          </span>
          <span className="flex items-center justify-center gap-2 rounded-xl bg-ink border border-cream/10 px-2 py-2.5 text-xs text-cream/90">
            <span className="text-sand"><AreaIcon /></span>
            {property.sqft ? `${property.sqft.toLocaleString()} Ft` : "N/A"}
          </span>
        </div>

        {/* Price + address */}
        <div className="mt-2 flex items-center justify-between gap-4 rounded-xl bg-ink border border-cream/10 px-4 py-4">
          <p className="font-serif text-2xl text-cream whitespace-nowrap">
            {formatPrice(property.price, property.currency, property.status)}
          </p>
          <div className="min-w-0 text-right">
            <p className="text-sm text-cream/90 truncate group-hover:text-bronze transition-colors">
              {property.title}
            </p>
            <p className="mt-0.5 text-xs text-sand truncate">
              {property.location}
              {property.borough ? `, ${property.borough}` : ""}
            </p>
          </div>
        </div>
      </Link>

      {/* Clickable tags */}
      <div className="mt-2 flex flex-wrap gap-2 px-1 pb-1">
        {property.tags.map((tag) => (
          <Link
            key={tag}
            href={`/properties?tag=${encodeURIComponent(tag)}`}
            className="chip rounded-full"
          >
            {tag}
          </Link>
        ))}
      </div>
    </div>
  );
}
