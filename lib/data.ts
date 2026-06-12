import { createClient } from "@/lib/supabase/server";
import { sampleProfile, sampleProperties } from "./sample-data";
import type { AgentProfile, Property } from "./types";

export type PropertyQuery = {
  status?: "sale" | "rent";
  tag?: string;
  borough?: string;
  minBeds?: number;
  minPrice?: number;
  maxPrice?: number;
  sort?: "newest" | "price-asc" | "price-desc";
};

function configured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

export async function getProperties(
  filters: PropertyQuery = {}
): Promise<Property[]> {
  const { status, borough, minBeds, minPrice, maxPrice, sort } = filters;
  const tag = filters.tag?.toUpperCase();

  if (!configured()) {
    let list = sampleProperties.filter(
      (p) =>
        (!status || p.status === status) &&
        (!tag || p.tags.map((t) => t.toUpperCase()).includes(tag)) &&
        (!borough || p.borough === borough) &&
        (!minBeds || p.bedrooms >= minBeds) &&
        (minPrice === undefined || p.price >= minPrice) &&
        (maxPrice === undefined || p.price <= maxPrice)
    );
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }

  const supabase = createClient();
  let query = supabase.from("properties").select("*").eq("published", true);
  if (status) query = query.eq("status", status);
  if (tag) query = query.contains("tags", [tag]);
  if (borough) query = query.eq("borough", borough);
  if (minBeds) query = query.gte("bedrooms", minBeds);
  if (minPrice !== undefined) query = query.gte("price", minPrice);
  if (maxPrice !== undefined) query = query.lte("price", maxPrice);

  if (sort === "price-asc") {
    query = query.order("price", { ascending: true });
  } else if (sort === "price-desc") {
    query = query.order("price", { ascending: false });
  } else {
    query = query.order("created_at", { ascending: false });
  }

  const { data } = await query;
  return (data ?? []) as Property[];
}

export async function getFeaturedProperties(): Promise<Property[]> {
  if (!configured()) {
    return sampleProperties.filter((p) => p.featured).slice(0, 3);
  }
  const supabase = createClient();
  const { data } = await supabase
    .from("properties")
    .select("*")
    .eq("published", true)
    .eq("featured", true)
    .order("created_at", { ascending: false })
    .limit(3);
  return (data ?? []) as Property[];
}

export async function getProperty(id: string): Promise<Property | null> {
  if (!configured()) {
    return sampleProperties.find((p) => p.id === id) ?? null;
  }
  const supabase = createClient();
  const { data } = await supabase
    .from("properties")
    .select("*")
    .eq("id", id)
    .eq("published", true)
    .maybeSingle();
  return (data as Property) ?? null;
}

export async function getProfile(): Promise<AgentProfile> {
  if (!configured()) return sampleProfile;
  const supabase = createClient();
  const { data } = await supabase
    .from("agent_profile")
    .select("*")
    .eq("id", 1)
    .maybeSingle();
  const profile = (data as AgentProfile) ?? sampleProfile;
  // Until David uploads his own photo in the dashboard,
  // fall back to the bundled image.
  return { ...profile, photo_url: profile.photo_url || "/images/david.jpg" };
}
