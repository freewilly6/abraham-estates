"use client";

import { useState } from "react";
import { createClient, supabaseConfigured } from "@/lib/supabase/client";

export default function ContactForm({
  propertyId,
  compact = false,
}: {
  propertyId?: string;
  compact?: boolean;
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? "") || null,
      message: String(data.get("message") ?? ""),
      // Demo property ids aren't real UUIDs — only send real ones
      property_id:
        propertyId && !propertyId.startsWith("sample-") ? propertyId : null,
    };

    if (!supabaseConfigured()) {
      // Demo mode — pretend it worked so the site can be previewed
      setTimeout(() => setStatus("sent"), 600);
      return;
    }

    const supabase = createClient();
    const { error } = await supabase.from("inquiries").insert(payload);

    if (error) {
      setStatus("error");
    } else {
      form.reset();
      setStatus("sent");
    }
  }

  if (status === "sent") {
    return (
      <div className="border border-bronze/40 bg-bronze/10 p-6 text-center">
        <p className="font-serif text-xl text-bronze">Message sent.</p>
        <p className="mt-2 text-sm text-sand">
          David will be in touch with you soon.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        name="name"
        required
        placeholder="Your name"
        className="input"
        autoComplete="name"
      />
      <div className={compact ? "space-y-4" : "grid gap-4 sm:grid-cols-2"}>
        <input
          name="email"
          type="email"
          required
          placeholder="Email address"
          className="input"
          autoComplete="email"
        />
        <input
          name="phone"
          type="tel"
          placeholder="Phone (optional)"
          className="input"
          autoComplete="tel"
        />
      </div>
      <textarea
        name="message"
        required
        rows={compact ? 3 : 5}
        placeholder={
          propertyId
            ? "I'm interested in this property..."
            : "Tell David what you're looking for..."
        }
        className="input resize-none"
      />
      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-solid w-full disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : "Send Message"}
      </button>
      {status === "error" && (
        <p className="text-sm text-red-400">
          Something went wrong. Please try again, or reach out on WhatsApp.
        </p>
      )}
    </form>
  );
}
