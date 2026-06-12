import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const supabase = createClient();

  const [propertiesRes, publishedRes, inquiriesRes, unreadRes] =
    await Promise.all([
      supabase.from("properties").select("id", { count: "exact", head: true }),
      supabase
        .from("properties")
        .select("id", { count: "exact", head: true })
        .eq("published", true),
      supabase.from("inquiries").select("id", { count: "exact", head: true }),
      supabase
        .from("inquiries")
        .select("id", { count: "exact", head: true })
        .eq("read", false),
    ]);

  const cards = [
    {
      label: "Total Properties",
      value: propertiesRes.count ?? 0,
      href: "/admin/properties",
    },
    {
      label: "Published",
      value: publishedRes.count ?? 0,
      href: "/admin/properties",
    },
    {
      label: "Inquiries",
      value: inquiriesRes.count ?? 0,
      href: "/admin/inquiries",
    },
    {
      label: "Unread Inquiries",
      value: unreadRes.count ?? 0,
      href: "/admin/inquiries",
    },
  ];

  return (
    <div>
      <h1 className="font-serif text-4xl">Dashboard</h1>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <Link
            key={c.label}
            href={c.href}
            className="bg-coal border border-cream/10 p-6 hover:border-bronze/50 transition-colors"
          >
            <p className="font-serif text-4xl text-bronze">{c.value}</p>
            <p className="mt-2 text-xs uppercase tracking-widest2 text-sand">
              {c.label}
            </p>
          </Link>
        ))}
      </div>

      <div className="mt-12 flex flex-col sm:flex-row gap-4">
        <Link href="/admin/properties/new" className="btn-solid text-center">
          + Add New Property
        </Link>
        <Link href="/admin/bio" className="btn-outline text-center">
          Edit My Bio
        </Link>
      </div>
    </div>
  );
}
