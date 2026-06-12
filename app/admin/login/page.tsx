"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient, supabaseConfigured } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const [loading, setLoading] = useState(false);
  const configured = supabaseConfigured();

  async function signInWithGoogle() {
    setLoading(true);
    const supabase = createClient();
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback?next=/admin`,
      },
    });
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="w-full max-w-md bg-coal border border-cream/10 p-10 text-center">
        <p className="font-serif text-3xl">
          Abraham <span className="text-bronze">Estates</span>
        </p>
        <p className="mt-2 text-xs uppercase tracking-widest2 text-sand">
          Agent Portal
        </p>

        {configured ? (
          <>
            <button
              onClick={signInWithGoogle}
              disabled={loading}
              className="mt-10 flex w-full items-center justify-center gap-3 bg-cream px-6 py-3.5 text-sm font-medium text-ink hover:bg-bronze transition-colors disabled:opacity-60"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.1A6.6 6.6 0 0 1 5.49 12c0-.73.13-1.43.35-2.1V7.06H2.18A11 11 0 0 0 1 12c0 1.77.43 3.45 1.18 4.94l3.66-2.84z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15A11 11 0 0 0 12 1 11 11 0 0 0 2.18 7.06l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z"
                />
              </svg>
              {loading ? "Redirecting..." : "Continue with Google"}
            </button>
            <p className="mt-6 text-xs text-sand leading-relaxed">
              Only authorized accounts can access the portal.
            </p>
          </>
        ) : (
          <div className="mt-10 border border-bronze/40 bg-bronze/10 p-6 text-left text-sm text-sand leading-relaxed">
            <p className="text-bronze font-medium">Supabase isn&apos;t connected yet.</p>
            <p className="mt-3">
              The site is running in demo mode. Follow{" "}
              <span className="text-cream">SETUP_GUIDE.md</span> in the project
              folder to connect Supabase and enable the agent portal.
            </p>
          </div>
        )}

        <Link
          href="/"
          className="mt-8 inline-block text-xs uppercase tracking-widest2 text-sand hover:text-bronze transition-colors"
        >
          ← Back to site
        </Link>
      </div>
    </div>
  );
}
