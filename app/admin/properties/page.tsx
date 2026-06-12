"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { formatPrice } from "@/lib/format";
import type { Property } from "@/lib/types";

export default function AdminPropertiesPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    const supabase = createClient();
    const { data } = await supabase
      .from("properties")
      .select("*")
      .order("created_at", { ascending: false });
    setProperties((data ?? []) as Property[]);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function handleDelete(p: Property) {
    if (!confirm(`Delete "${p.title}"? This cannot be undone.`)) return;
    const supabase = createClient();
    const { error } = await supabase.from("properties").delete().eq("id", p.id);
    if (error) {
      alert(`Could not delete: ${error.message}`);
    } else {
      setProperties((prev) => prev.filter((x) => x.id !== p.id));
    }
  }

  async function togglePublished(p: Property) {
    const supabase = createClient();
    const { error } = await supabase
      .from("properties")
      .update({ published: !p.published })
      .eq("id", p.id);
    if (!error) {
      setProperties((prev) =>
        prev.map((x) =>
          x.id === p.id ? { ...x, published: !p.published } : x
        )
      );
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <h1 className="font-serif text-4xl">Properties</h1>
        <Link href="/admin/properties/new" className="btn-solid">
          + Add Property
        </Link>
      </div>

      {loading ? (
        <p className="mt-10 text-sand">Loading...</p>
      ) : properties.length === 0 ? (
        <div className="mt-10 bg-coal border border-cream/10 p-10 text-center">
          <p className="text-sand">No properties yet.</p>
          <Link
            href="/admin/properties/new"
            className="btn-solid mt-6 inline-block"
          >
            Add Your First Property
          </Link>
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          {properties.map((p) => (
            <div
              key={p.id}
              className="flex flex-col sm:flex-row sm:items-center gap-4 bg-coal border border-cream/10 p-4"
            >
              <div className="h-20 w-28 shrink-0 overflow-hidden bg-ink">
                {p.images[0] ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={p.images[0]}
                    alt={p.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-[10px] text-sand">
                    No photo
                  </div>
                )}
              </div>

              <div className="flex-1 min-w-0">
                <p className="font-serif text-xl truncate">{p.title}</p>
                <p className="text-sm text-sand truncate">
                  {p.location} ·{" "}
                  {formatPrice(p.price, p.currency, p.status)} ·{" "}
                  {p.status === "sale" ? "For Sale" : "For Rent"}
                </p>
                <div className="mt-1 flex gap-2">
                  {p.featured && (
                    <span className="text-[10px] uppercase tracking-widest2 text-bronze">
                      Featured
                    </span>
                  )}
                  <span
                    className={`text-[10px] uppercase tracking-widest2 ${
                      p.published ? "text-green-400" : "text-sand"
                    }`}
                  >
                    {p.published ? "Published" : "Hidden"}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 text-xs uppercase tracking-widest2">
                <button
                  onClick={() => togglePublished(p)}
                  className="text-sand hover:text-cream transition-colors"
                >
                  {p.published ? "Hide" : "Publish"}
                </button>
                <Link
                  href={`/admin/properties/${p.id}/edit`}
                  className="text-bronze hover:text-cream transition-colors"
                >
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(p)}
                  className="text-red-400 hover:text-red-300 transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
