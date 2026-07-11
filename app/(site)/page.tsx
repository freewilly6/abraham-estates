import Link from "next/link";
import PropertyCard from "@/components/PropertyCard";
import Reveal from "@/components/Reveal";
import WordReveal from "@/components/WordReveal";
import { getFeaturedProperties, getProfile } from "@/lib/data";

export const dynamic = "force-dynamic";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=2000&q=80";

export default async function HomePage() {
  const [featured, profile] = await Promise.all([
    getFeaturedProperties(),
    getProfile(),
  ]);

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-screen items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${HERO_IMAGE})` }}
        />
        <div className="absolute inset-0 bg-ink/75" />
        <div className="relative z-10 mx-auto max-w-4xl px-6 py-24 md:py-40 text-center">
          <Reveal>
            <p className="label">Trinidad &amp; Tobago Land</p>
          </Reveal>
          <WordReveal
            as="h1"
            text="Find the ground to build your future."
            stagger={110}
            className="mt-6 font-serif text-5xl md:text-7xl leading-tight"
          />
          <Reveal delay={500}>
            <p className="mx-auto mt-6 max-w-xl text-sand leading-relaxed">
              From beachfront plots to rolling agricultural acreage, {profile.name}{" "}
              helps you buy and sell exceptional parcels of land across Trinidad
              &amp; Tobago.
            </p>
          </Reveal>
          <Reveal delay={700}>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/properties" className="btn-solid">
                View Land Listings
              </Link>
              <Link href="/about" className="btn-outline">
                Meet David
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Featured listings */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="flex items-end justify-between gap-6">
          <div>
            <Reveal>
              <p className="label">Featured Land</p>
            </Reveal>
            <WordReveal
              as="h2"
              text="Parcels worth a closer look"
              className="mt-4 font-serif text-4xl md:text-5xl block"
            />
          </div>
          <Link
            href="/properties"
            className="link-underline hidden md:inline-block text-xs uppercase tracking-widest2 text-bronze whitespace-nowrap"
          >
            View All →
          </Link>
        </div>

        {featured.length > 0 ? (
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {featured.map((p, i) => (
              <Reveal key={p.id} delay={i * 150}>
                <PropertyCard property={p} />
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="mt-12 text-sand">
            New land listings are on the way. Check back soon.
          </p>
        )}

        <div className="mt-10 md:hidden text-center">
          <Link href="/properties" className="btn-outline">
            View All Land
          </Link>
        </div>
      </section>

      {/* About preview */}
      <section>
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24 grid gap-10 md:gap-12 md:grid-cols-2 items-center">
          <Reveal variant="zoom" className="overflow-hidden">
            {profile.photo_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={profile.photo_url}
                alt={profile.name}
                className="aspect-[4/5] w-full object-cover"
              />
            ) : (
              <div className="aspect-[4/5] w-full bg-ink" />
            )}
          </Reveal>
          <div>
            <Reveal>
              <p className="label">Your Agent</p>
            </Reveal>
            <Reveal variant="group">
              <h2 className="mt-4 font-script text-7xl md:text-8xl lg:text-9xl leading-none overflow-x-clip">
                <span className="slide-left block text-left">
                  {profile.name.split(" ")[0]}
                </span>
                <span className="slide-right block text-right">
                  {profile.name.split(" ").slice(1).join(" ")}
                </span>
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-2 text-sm uppercase tracking-wider text-sand">
                {profile.title}
              </p>
              <p className="mt-6 leading-relaxed text-cream/85 whitespace-pre-line">
                {profile.bio.split("\n\n")[0]}
              </p>
              <Link href="/about" className="btn-outline mt-8">
                Meet Our Agent
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-4xl px-6 py-16 md:py-24 text-center">
        <Reveal>
          <p className="label">Ready When You Are</p>
        </Reveal>
        <WordReveal
          as="h2"
          text="Looking to buy or sell land in Trinidad?"
          className="mt-4 font-serif text-4xl md:text-5xl block"
        />
        <Reveal delay={300}>
          <p className="mx-auto mt-6 max-w-xl text-sand leading-relaxed">
            Tell David what kind of parcel you&apos;re looking for and he&apos;ll
            find the right plot, or the right buyer.
          </p>
          <div className="mt-10">
            <Link href="/contact" className="btn-solid">
              Get In Touch
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
