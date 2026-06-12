"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { BOROUGHS } from "@/lib/boroughs";
import type { Property } from "@/lib/types";

type Draft = Omit<Property, "id" | "created_at">;

const empty: Draft = {
  title: "",
  description: "",
  status: "sale",
  price: 0,
  currency: "TTD",
  location: "",
  borough: "",
  bedrooms: 0,
  bathrooms: 0,
  sqft: null,
  images: [],
  tags: [],
  featured: false,
  published: true,
};

export default function PropertyForm({
  property,
}: {
  property?: Property;
}) {
  const router = useRouter();
  const [draft, setDraft] = useState<Draft>(
    property ? { ...property } : empty
  );
  const [tagsText, setTagsText] = useState(
    (property?.tags ?? []).join(", ")
  );
  const [newFiles, setNewFiles] = useState<File[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function set<K extends keyof Draft>(key: K, value: Draft[K]) {
    setDraft((d) => ({ ...d, [key]: value }));
  }

  function removeExistingImage(url: string) {
    set(
      "images",
      draft.images.filter((u) => u !== url)
    );
  }

  function removeNewFile(index: number) {
    setNewFiles((files) => files.filter((_, i) => i !== index));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const supabase = createClient();

    try {
      // 1. Upload any newly selected photos
      const uploadedUrls: string[] = [];
      for (const file of newFiles) {
        const ext = file.name.split(".").pop() || "jpg";
        const path = `${crypto.randomUUID()}.${ext}`;
        const { error: uploadError } = await supabase.storage
          .from("property-images")
          .upload(path, file);
        if (uploadError) throw new Error(`Photo upload failed: ${uploadError.message}`);
        const { data } = supabase.storage
          .from("property-images")
          .getPublicUrl(path);
        uploadedUrls.push(data.publicUrl);
      }

      const payload = {
        ...draft,
        sqft: draft.sqft || null,
        images: [...draft.images, ...uploadedUrls],
        tags: tagsText
          .split(",")
          .map((t) => t.trim().toUpperCase())
          .filter(Boolean),
      };

      // 2. Insert or update
      if (property) {
        const { error: dbError } = await supabase
          .from("properties")
          .update(payload)
          .eq("id", property.id);
        if (dbError) throw new Error(dbError.message);
      } else {
        const { error: dbError } = await supabase
          .from("properties")
          .insert(payload);
        if (dbError) throw new Error(dbError.message);
      }

      router.push("/admin/properties");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-3xl">
      {/* Basics */}
      <div className="space-y-4">
        <div>
          <label className="label block mb-2">Title</label>
          <input
            required
            value={draft.title}
            onChange={(e) => set("title", e.target.value)}
            placeholder="e.g. Modern Family Villa"
            className="input"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label block mb-2">Location</label>
            <input
              required
              value={draft.location}
              onChange={(e) => set("location", e.target.value)}
              placeholder="e.g. Westmoorings, Port of Spain"
              className="input"
            />
          </div>
          <div>
            <label className="label block mb-2">Borough</label>
            <select
              value={draft.borough}
              onChange={(e) => set("borough", e.target.value)}
              className="input"
            >
              <option value="">Select a borough...</option>
              {BOROUGHS.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="label block mb-2">Description</label>
          <textarea
            rows={6}
            value={draft.description}
            onChange={(e) => set("description", e.target.value)}
            placeholder="Describe the property..."
            className="input resize-none"
          />
        </div>
      </div>

      {/* Pricing */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="label block mb-2">Listing Type</label>
          <select
            value={draft.status}
            onChange={(e) => set("status", e.target.value as Draft["status"])}
            className="input"
          >
            <option value="sale">For Sale</option>
            <option value="rent">For Rent</option>
          </select>
        </div>
        <div>
          <label className="label block mb-2">Currency</label>
          <select
            value={draft.currency}
            onChange={(e) =>
              set("currency", e.target.value as Draft["currency"])
            }
            className="input"
          >
            <option value="TTD">TTD (TT$)</option>
            <option value="USD">USD (US$)</option>
          </select>
        </div>
        <div>
          <label className="label block mb-2">
            Price {draft.status === "rent" && "(per month)"}
          </label>
          <input
            required
            type="number"
            min={0}
            value={draft.price || ""}
            onChange={(e) => set("price", Number(e.target.value))}
            placeholder="0"
            className="input"
          />
        </div>
      </div>

      {/* Specs */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="label block mb-2">Bedrooms</label>
          <input
            type="number"
            min={0}
            value={draft.bedrooms || ""}
            onChange={(e) => set("bedrooms", Number(e.target.value))}
            placeholder="0"
            className="input"
          />
        </div>
        <div>
          <label className="label block mb-2">Bathrooms</label>
          <input
            type="number"
            min={0}
            value={draft.bathrooms || ""}
            onChange={(e) => set("bathrooms", Number(e.target.value))}
            placeholder="0"
            className="input"
          />
        </div>
        <div>
          <label className="label block mb-2">Square Feet</label>
          <input
            type="number"
            min={0}
            value={draft.sqft ?? ""}
            onChange={(e) =>
              set("sqft", e.target.value ? Number(e.target.value) : null)
            }
            placeholder="Optional"
            className="input"
          />
        </div>
      </div>

      {/* Tags */}
      <div>
        <label className="label block mb-2">Tags</label>
        <input
          value={tagsText}
          onChange={(e) => setTagsText(e.target.value)}
          placeholder="e.g. LAND, WESTMOORINGS, POOL"
          className="input"
        />
        <p className="mt-1 text-xs text-sand">
          Separate with commas. Tags appear on the listing and visitors can
          click them to filter properties (the For Sale / For Rent tag is added
          automatically).
        </p>
      </div>

      {/* Photos */}
      <div>
        <label className="label block mb-2">Photos</label>
        <p className="text-xs text-sand mb-3">
          The first photo is the cover image shown on listing cards.
        </p>

        {(draft.images.length > 0 || newFiles.length > 0) && (
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 mb-4">
            {draft.images.map((url) => (
              <div key={url} className="relative group aspect-[4/3]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={url}
                  alt="Property photo"
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => removeExistingImage(url)}
                  className="absolute top-1 right-1 bg-ink/80 px-2 py-1 text-xs text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  Remove
                </button>
              </div>
            ))}
            {newFiles.map((file, i) => (
              <div key={i} className="relative group aspect-[4/3]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={URL.createObjectURL(file)}
                  alt={`New photo ${i + 1}`}
                  className="h-full w-full object-cover opacity-80"
                />
                <span className="absolute bottom-1 left-1 bg-bronze px-1.5 py-0.5 text-[10px] text-ink">
                  New
                </span>
                <button
                  type="button"
                  onClick={() => removeNewFile(i)}
                  className="absolute top-1 right-1 bg-ink/80 px-2 py-1 text-xs text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}

        <input
          type="file"
          accept="image/*"
          multiple
          onChange={(e) =>
            setNewFiles((prev) => [
              ...prev,
              ...Array.from(e.target.files ?? []),
            ])
          }
          className="block text-sm text-sand file:mr-4 file:border-0 file:bg-cream file:px-4 file:py-2 file:text-xs file:uppercase file:tracking-widest2 file:text-ink hover:file:bg-bronze file:cursor-pointer"
        />
      </div>

      {/* Flags */}
      <div className="flex flex-col sm:flex-row gap-6">
        <label className="flex items-center gap-3 text-sm cursor-pointer">
          <input
            type="checkbox"
            checked={draft.featured}
            onChange={(e) => set("featured", e.target.checked)}
            className="h-4 w-4 accent-bronze"
          />
          Featured (shown on home page)
        </label>
        <label className="flex items-center gap-3 text-sm cursor-pointer">
          <input
            type="checkbox"
            checked={draft.published}
            onChange={(e) => set("published", e.target.checked)}
            className="h-4 w-4 accent-bronze"
          />
          Published (visible to the public)
        </label>
      </div>

      {error && <p className="text-sm text-red-400">{error}</p>}

      <div className="flex gap-4">
        <button
          type="submit"
          disabled={saving}
          className="btn-solid disabled:opacity-60"
        >
          {saving
            ? "Saving..."
            : property
            ? "Save Changes"
            : "Create Property"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/admin/properties")}
          className="btn-outline"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
