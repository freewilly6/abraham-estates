"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import PropertyForm from "@/components/admin/PropertyForm";
import type { Property } from "@/lib/types";

export default function EditPropertyPage() {
  const params = useParams<{ id: string }>();
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const supabase = createClient();
      const { data } = await supabase
        .from("properties")
        .select("*")
        .eq("id", params.id)
        .maybeSingle();
      setProperty((data as Property) ?? null);
      setLoading(false);
    }
    load();
  }, [params.id]);

  if (loading) return <p className="text-sand">Loading...</p>;
  if (!property) return <p className="text-sand">Property not found.</p>;

  return (
    <div>
      <h1 className="font-serif text-4xl">Edit Property</h1>
      <div className="mt-8">
        <PropertyForm property={property} />
      </div>
    </div>
  );
}
