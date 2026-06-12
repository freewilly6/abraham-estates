"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import SignOutButton from "./SignOutButton";

const links = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/properties", label: "Properties" },
  { href: "/admin/inquiries", label: "Inquiries" },
  { href: "/admin/bio", label: "My Bio" },
];

export default function AdminNav({ email }: { email: string }) {
  const pathname = usePathname();

  return (
    <header className="border-b border-cream/10 bg-coal">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex items-center justify-between py-4">
          <Link href="/admin" className="font-serif text-xl">
            Abraham <span className="text-bronze">Estates</span>{" "}
            <span className="text-xs uppercase tracking-widest2 text-sand ml-2">
              Admin
            </span>
          </Link>
          <div className="flex items-center gap-4">
            <span className="hidden sm:block text-xs text-sand">{email}</span>
            <Link
              href="/"
              target="_blank"
              className="text-xs uppercase tracking-widest2 text-sand hover:text-bronze transition-colors"
            >
              View Site ↗
            </Link>
            <SignOutButton small />
          </div>
        </div>

        <nav className="flex gap-1 overflow-x-auto">
          {links.map((l) => {
            const active =
              l.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`px-4 py-3 text-xs uppercase tracking-widest2 border-b-2 whitespace-nowrap transition-colors ${
                  active
                    ? "border-bronze text-bronze"
                    : "border-transparent text-sand hover:text-cream"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
