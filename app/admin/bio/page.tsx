"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { AgentProfile } from "@/lib/types";

const emptyProfile: AgentProfile = {
  id: 1,
  name: "David Abraham",
  title: "Realtor · Trinidad & Tobago",
  bio: "",
  photo_url: null,
  phone: "",
  whatsapp: "",
  email: "",
  instagram: null,
  facebook: null,
};

export default function AdminBioPage() {
  const [profile, setProfile] = useState<AgentProfile>(emptyProfile);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      const supabase = createClient();
      const { data } = await supabase
        .from("agent_profile")
        .select("*")
        .eq("id", 1)
        .maybeSingle();
      if (data) setProfile(data as AgentProfile);
      setLoading(false);
    }
    load();
  }, []);

  function set<K extends keyof AgentProfile>(key: K, value: AgentProfile[K]) {
    setProfile((p) => ({ ...p, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    setError(null);

    const supabase = createClient();

    try {
      let photo_url = profile.photo_url;

      if (photoFile) {
        const ext = photoFile.name.split(".").pop() || "jpg";
        const path = `profile-${crypto.randomUUID()}.${ext}`;
        const { error: uploadError } = await supabase.storage
          .from("property-images")
          .upload(path, photoFile);
        if (uploadError)
          throw new Error(`Photo upload failed: ${uploadError.message}`);
        const { data } = supabase.storage
          .from("property-images")
          .getPublicUrl(path);
        photo_url = data.publicUrl;
      }

      const { error: dbError } = await supabase
        .from("agent_profile")
        .upsert({ ...profile, photo_url, id: 1 });
      if (dbError) throw new Error(dbError.message);

      setProfile((p) => ({ ...p, photo_url }));
      setPhotoFile(null);
      setMessage("Saved! Your bio is live on the site.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <p className="text-sand">Loading...</p>;

  return (
    <div>
      <h1 className="font-serif text-4xl">My Bio</h1>
      <p className="mt-2 text-sm text-sand">
        This information appears on the About page, footer, and contact page.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-6 max-w-2xl">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label block mb-2">Name</label>
            <input
              required
              value={profile.name}
              onChange={(e) => set("name", e.target.value)}
              className="input"
            />
          </div>
          <div>
            <label className="label block mb-2">Professional Title</label>
            <input
              value={profile.title}
              onChange={(e) => set("title", e.target.value)}
              placeholder="e.g. Realtor · Trinidad & Tobago"
              className="input"
            />
          </div>
        </div>

        <div>
          <label className="label block mb-2">Bio</label>
          <textarea
            rows={8}
            value={profile.bio}
            onChange={(e) => set("bio", e.target.value)}
            placeholder="Tell visitors about yourself, your experience, and how you work..."
            className="input resize-none"
          />
          <p className="mt-1 text-xs text-sand">
            Use a blank line between paragraphs.
          </p>
        </div>

        <div>
          <label className="label block mb-2">Profile Photo</label>
          {profile.photo_url && !photoFile && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={profile.photo_url}
              alt="Current profile"
              className="mb-3 h-40 w-32 object-cover"
            />
          )}
          {photoFile && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={URL.createObjectURL(photoFile)}
              alt="New profile"
              className="mb-3 h-40 w-32 object-cover"
            />
          )}
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setPhotoFile(e.target.files?.[0] ?? null)}
            className="block text-sm text-sand file:mr-4 file:border-0 file:bg-cream file:px-4 file:py-2 file:text-xs file:uppercase file:tracking-widest2 file:text-ink hover:file:bg-bronze file:cursor-pointer"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label block mb-2">Phone (shown on site)</label>
            <input
              value={profile.phone}
              onChange={(e) => set("phone", e.target.value)}
              placeholder="+1 (868) 555-0123"
              className="input"
            />
          </div>
          <div>
            <label className="label block mb-2">WhatsApp Number</label>
            <input
              value={profile.whatsapp}
              onChange={(e) =>
                set("whatsapp", e.target.value.replace(/[^\d]/g, ""))
              }
              placeholder="18685550123 (digits only)"
              className="input"
            />
            <p className="mt-1 text-xs text-sand">
              Country code + number, digits only. Used for WhatsApp buttons.
            </p>
          </div>
        </div>

        <div>
          <label className="label block mb-2">Public Email</label>
          <input
            type="email"
            value={profile.email}
            onChange={(e) => set("email", e.target.value)}
            placeholder="david@abrahamestates.com"
            className="input"
          />
        </div>

        {message && <p className="text-sm text-green-400">{message}</p>}
        {error && <p className="text-sm text-red-400">{error}</p>}

        <button
          type="submit"
          disabled={saving}
          className="btn-solid disabled:opacity-60"
        >
          {saving ? "Saving..." : "Save Bio"}
        </button>
      </form>
    </div>
  );
}
