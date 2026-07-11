import Link from "next/link";
import type { AgentProfile } from "@/lib/types";

export default function Footer({ profile }: { profile: AgentProfile }) {
  return (
    <footer className="border-t border-cream/10 bg-ink">
      <div className="mx-auto max-w-7xl px-6 py-12 md:py-16 grid gap-10 md:gap-12 md:grid-cols-3">
        <div>
          <p className="font-serif text-2xl">
            Abraham <span className="text-bronze">Estates</span>
          </p>
          <p className="mt-4 text-sm text-sand leading-relaxed">
            Real estate done right in Trinidad &amp; Tobago. Buying, renting,
            or selling, {profile.name} is here to help.
          </p>
        </div>

        <div>
          <p className="label">Explore</p>
          <nav className="mt-4 flex flex-col items-start gap-3 text-sm text-sand">
            <Link href="/properties" className="link-underline">
              Properties
            </Link>
            <Link href="/properties?status=sale" className="link-underline">
              For Sale
            </Link>
            <Link href="/properties?status=rent" className="link-underline">
              For Rent
            </Link>
            <Link href="/about" className="link-underline">
              About David
            </Link>
            <Link href="/contact" className="link-underline">
              Contact
            </Link>
          </nav>
        </div>

        <div>
          <p className="label">Contact</p>
          <div className="mt-4 flex flex-col items-start gap-3 text-sm text-sand">
            {profile.phone && <span>{profile.phone}</span>}
            {profile.email && (
              <a href={`mailto:${profile.email}`} className="link-underline">
                {profile.email}
              </a>
            )}
            {profile.whatsapp && (
              <a
                href={`https://wa.me/${profile.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline"
              >
                WhatsApp
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-sand/60">
          <span>
            © {new Date().getFullYear()} Abraham Estates. All rights reserved.
          </span>
          <Link href="/admin" className="link-underline">
            Agent Login
          </Link>
        </div>
      </div>
    </footer>
  );
}
