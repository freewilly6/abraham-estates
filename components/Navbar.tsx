"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/properties", label: "Properties" },
  { href: "/about", label: "Meet Our Agent" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const blurred = scrolled || open;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        blurred
          ? "bg-ink/40 backdrop-blur-xl border-b border-cream/10"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 py-5 flex items-center justify-between">
        <Link href="/" className="font-serif text-2xl tracking-wide">
          Abraham <span className="text-bronze">Estates</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="link-underline font-serif uppercase tracking-[0.08em] text-cream/90"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="font-serif uppercase tracking-[0.08em] rounded-full bg-cream text-ink px-7 py-2.5 hover:bg-bronze transition-colors"
          >
            Contact
          </Link>
        </nav>

        {/* Mobile toggle */}
        <button
          aria-label="Toggle menu"
          className="md:hidden flex flex-col gap-1.5"
          onClick={() => setOpen(!open)}
        >
          <span className="block w-6 h-px bg-cream" />
          <span className="block w-6 h-px bg-cream" />
          <span className="block w-6 h-px bg-cream" />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="md:hidden bg-ink/80 backdrop-blur-xl border-t border-cream/10 px-6 py-6 flex flex-col gap-5">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="link-underline self-start font-serif uppercase tracking-[0.08em] text-cream/90"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="font-serif uppercase tracking-[0.08em] rounded-full bg-cream text-ink px-7 py-2.5 text-center hover:bg-bronze transition-colors"
          >
            Contact
          </Link>
        </nav>
      )}
    </header>
  );
}
