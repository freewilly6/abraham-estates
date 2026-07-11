import Link from "next/link";
import Reveal from "@/components/Reveal";
import WordReveal from "@/components/WordReveal";
import { getProfile } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const profile = await getProfile();

  return (
    <div className="mx-auto max-w-7xl px-6 pt-28 pb-16 md:pt-36 md:pb-24">
      <Reveal>
        <p className="label">About</p>
      </Reveal>
      <WordReveal
        as="h1"
        text={profile.name}
        className="mt-4 font-serif text-5xl md:text-6xl block"
      />
      <Reveal delay={200}>
        <p className="mt-3 text-sm uppercase tracking-wider text-sand">
          {profile.title}
        </p>
      </Reveal>

      <div className="mt-10 md:mt-16 grid gap-10 lg:gap-12 lg:grid-cols-5">
        <Reveal variant="zoom" className="lg:col-span-2 overflow-hidden">
          {profile.photo_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={profile.photo_url}
              alt={profile.name}
              className="aspect-[4/5] w-full object-cover"
            />
          ) : (
            <div className="aspect-[4/5] w-full bg-coal" />
          )}
        </Reveal>

        <div className="lg:col-span-3">
          <Reveal>
            <div className="leading-loose text-cream/85 whitespace-pre-line">
              {profile.bio}
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="mt-12 border-t border-cream/10 pt-8 space-y-3 text-sm text-sand">
              {profile.phone && <p>Phone: {profile.phone}</p>}
              {profile.email && (
                <p>
                  Email:{" "}
                  <a
                    href={`mailto:${profile.email}`}
                    className="link-underline text-bronze"
                  >
                    {profile.email}
                  </a>
                </p>
              )}
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link href="/properties" className="btn-solid">
                Browse Properties
              </Link>
              <Link href="/contact" className="btn-outline">
                Contact David
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
