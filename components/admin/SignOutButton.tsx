"use client";

import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function SignOutButton({ small = false }: { small?: boolean }) {
  const router = useRouter();

  async function signOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <button
      onClick={signOut}
      className={
        small
          ? "text-xs uppercase tracking-widest2 text-sand hover:text-bronze transition-colors"
          : "btn-outline"
      }
    >
      Sign Out
    </button>
  );
}
