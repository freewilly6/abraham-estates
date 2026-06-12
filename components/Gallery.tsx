"use client";

import Link from "next/link";
import { useState } from "react";

/**
 * Full-height gallery pane for the property detail page.
 * Sits in a sticky column on desktop so it stays put while
 * the info panel on the right scrolls.
 */
export default function Gallery({
  images,
  title,
  status,
}: {
  images: string[];
  title: string;
  status: "sale" | "rent";
}) {
  const [active, setActive] = useState(0);

  return (
    <div className="relative h-[55vh] lg:h-screen w-full overflow-hidden bg-coal">
      {images.length ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={active}
          src={images[active]}
          alt={`${title}, photo ${active + 1}`}
          className="h-full w-full object-cover animate-fadezoom"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-sand">
          Photos coming soon
        </div>
      )}

      {/* Soft gradient so the navbar stays readable over the photo */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-ink/70 to-transparent" />

      {/* Status tag */}
      <Link
        href={`/properties?status=${status}`}
        className="chip absolute top-24 left-6 bg-ink/70 backdrop-blur"
      >
        {status === "sale" ? "For Sale" : "For Rent"}
      </Link>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="absolute bottom-6 left-6 right-6 flex gap-3 overflow-x-auto pb-1">
          {images.map((src, i) => (
            <button
              key={src + i}
              onClick={() => setActive(i)}
              aria-label={`Show photo ${i + 1}`}
              className={`h-16 w-24 shrink-0 overflow-hidden border-2 transition-opacity ${
                i === active
                  ? "border-cream"
                  : "border-transparent opacity-60 hover:opacity-100"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={`${title} thumbnail ${i + 1}`}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
