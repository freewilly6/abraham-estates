"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Inquiry } from "@/lib/types";

type InquiryWithProperty = Inquiry & {
  properties: { title: string } | null;
};

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState<InquiryWithProperty[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const supabase = createClient();
      const { data } = await supabase
        .from("inquiries")
        .select("*, properties(title)")
        .order("created_at", { ascending: false });
      setInquiries((data ?? []) as InquiryWithProperty[]);
      setLoading(false);
    }
    load();
  }, []);

  async function toggleRead(inquiry: InquiryWithProperty) {
    const supabase = createClient();
    const { error } = await supabase
      .from("inquiries")
      .update({ read: !inquiry.read })
      .eq("id", inquiry.id);
    if (!error) {
      setInquiries((prev) =>
        prev.map((i) =>
          i.id === inquiry.id ? { ...i, read: !inquiry.read } : i
        )
      );
    }
  }

  async function handleDelete(inquiry: InquiryWithProperty) {
    if (!confirm(`Delete the inquiry from ${inquiry.name}?`)) return;
    const supabase = createClient();
    const { error } = await supabase
      .from("inquiries")
      .delete()
      .eq("id", inquiry.id);
    if (!error) {
      setInquiries((prev) => prev.filter((i) => i.id !== inquiry.id));
    }
  }

  return (
    <div>
      <h1 className="font-serif text-4xl">Inquiries</h1>
      <p className="mt-2 text-sm text-sand">
        Messages sent through the website contact forms.
      </p>

      {loading ? (
        <p className="mt-10 text-sand">Loading...</p>
      ) : inquiries.length === 0 ? (
        <p className="mt-10 text-sand">No inquiries yet.</p>
      ) : (
        <div className="mt-8 space-y-4">
          {inquiries.map((inquiry) => (
            <div
              key={inquiry.id}
              className={`bg-coal border p-6 ${
                inquiry.read ? "border-cream/10" : "border-bronze/50"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-medium">
                    {inquiry.name}
                    {!inquiry.read && (
                      <span className="ml-3 text-[10px] uppercase tracking-widest2 text-bronze">
                        New
                      </span>
                    )}
                  </p>
                  <p className="mt-1 text-sm text-sand">
                    <a
                      href={`mailto:${inquiry.email}`}
                      className="hover:text-bronze"
                    >
                      {inquiry.email}
                    </a>
                    {inquiry.phone && <> · {inquiry.phone}</>}
                  </p>
                  {inquiry.properties && (
                    <p className="mt-1 text-xs uppercase tracking-widest2 text-bronze">
                      Re: {inquiry.properties.title}
                    </p>
                  )}
                </div>
                <span className="text-xs text-sand">
                  {new Date(inquiry.created_at).toLocaleDateString("en-TT", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-cream/85 whitespace-pre-line">
                {inquiry.message}
              </p>

              <div className="mt-4 flex gap-4 text-xs uppercase tracking-widest2">
                <button
                  onClick={() => toggleRead(inquiry)}
                  className="text-sand hover:text-cream transition-colors"
                >
                  Mark as {inquiry.read ? "Unread" : "Read"}
                </button>
                <button
                  onClick={() => handleDelete(inquiry)}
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
