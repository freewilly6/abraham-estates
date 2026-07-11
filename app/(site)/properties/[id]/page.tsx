import Link from "next/link";
import { notFound } from "next/navigation";
import { getProfile, getProperty } from "@/lib/data";
import { formatPrice } from "@/lib/format";
import ContactForm from "@/components/ContactForm";
import Gallery from "@/components/Gallery";
import Reveal from "@/components/Reveal";
import WordReveal from "@/components/WordReveal";

export const dynamic = "force-dynamic";

export default async function PropertyDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const [property, profile] = await Promise.all([
    getProperty(params.id),
    getProfile(),
  ]);

  if (!property) notFound();

  const whatsappHref = profile.whatsapp
    ? `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(
        `Hi David, I'm interested in "${property.title}" (${property.location}) listed on Abraham Estates.`
      )}`
    : null;

  const details: [string, string][] = [
    ["Listing Type", property.status === "sale" ? "For Sale" : "For Rent"],
    ["Location", property.location],
    ["Borough", property.borough || "N/A"],
    ["Bedrooms", String(property.bedrooms)],
    ["Bathrooms", String(property.bathrooms)],
    [
      "Floor Area",
      property.sqft ? `${property.sqft.toLocaleString()} sq. ft.` : "N/A",
    ],
    ["Currency", property.currency],
  ];
  if (property.created_at) {
    details.push([
      "Listed",
      new Date(property.created_at).toLocaleDateString("en-TT", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
    ]);
  }

  return (
    <div className="lg:grid lg:grid-cols-2">
      {/* Left — image stays in place while the right side scrolls */}
      <div className="lg:sticky lg:top-0 lg:h-screen">
        <Gallery
          images={property.images}
          title={property.title}
          status={property.status}
        />
      </div>

      {/* Right — scrolling info panel */}
      <div className="px-6 sm:px-10 lg:px-14 pt-12 lg:pt-32 pb-16 md:pb-24">
        <Link
          href="/properties"
          className="link-underline inline-block text-xs uppercase tracking-widest2 text-sand"
        >
          ← All Properties
        </Link>

        <Reveal>
          <p className="label mt-10">Abraham Estates</p>
          <WordReveal
            as="h1"
            text={property.title}
            className="mt-4 font-serif italic uppercase text-3xl md:text-4xl xl:text-5xl leading-tight"
          />
          <p className="mt-4 text-sand">{property.location}</p>
        </Reveal>

        {/* Clickable tags */}
        <Reveal delay={100}>
          <div className="mt-6 flex flex-wrap gap-2">
            <Link
              href={`/properties?status=${property.status}`}
              className="chip"
            >
              {property.status === "sale" ? "For Sale" : "For Rent"}
            </Link>
            {property.tags.map((tag) => (
              <Link
                key={tag}
                href={`/properties?tag=${encodeURIComponent(tag)}`}
                className="chip"
              >
                {tag}
              </Link>
            ))}
          </div>
        </Reveal>

        {/* Description */}
        <Reveal delay={150}>
          <p className="mt-10 leading-loose text-cream/85 whitespace-pre-line">
            {property.description}
          </p>
        </Reveal>

        {whatsappHref && (
          <Reveal delay={200}>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-block rounded-full border border-cream/40 px-10 py-4 text-xs uppercase tracking-widest2 hover:border-bronze hover:text-bronze transition-colors"
            >
              Book a Visit
            </a>
          </Reveal>
        )}

        {/* Big numbers — size & price */}
        <div className="mt-14 md:mt-20 space-y-10 md:space-y-16">
          {property.sqft ? (
            <Reveal>
              <p className="font-serif italic text-2xl text-cream/90">Size</p>
              <p className="mt-3 font-serif text-7xl md:text-8xl leading-none">
                {property.sqft.toLocaleString()}
                <span className="font-serif italic text-2xl text-sand">
                  {" "}
                  sq. ft.
                </span>
              </p>
              <p className="mt-3 text-sm text-sand">total area</p>
            </Reveal>
          ) : null}

          <Reveal>
            <p className="font-serif italic text-2xl text-cream/90">Price</p>
            <p className="mt-3 font-serif text-5xl md:text-6xl leading-none">
              {formatPrice(property.price, property.currency, property.status)}
            </p>
            <p className="mt-3 text-sm text-sand">
              {property.status === "rent" ? "per month" : "asking price"}
            </p>
          </Reveal>
        </div>

        {/* Contact form */}
        <Reveal>
          <div className="mt-14 md:mt-20 bg-coal border border-cream/10 p-8">
            <h2 className="font-serif italic text-2xl">
              Interested in this property?
            </h2>
            <p className="mt-2 text-sm text-sand">
              Send David a message and he&apos;ll get back to you.
            </p>
            <div className="mt-6">
              <ContactForm propertyId={property.id} compact />
            </div>
          </div>
        </Reveal>

        {/* Additional details */}
        <Reveal>
          <div className="mt-14 md:mt-20">
            <p className="label">Additional Details</p>
            <dl className="mt-6">
              {details.map(([term, value]) => (
                <div
                  key={term}
                  className="flex items-center justify-between gap-6 border-b border-cream/10 py-4"
                >
                  <dt className="text-xs uppercase tracking-widest2 text-sand">
                    {term}
                  </dt>
                  <dd className="text-sm text-cream/90 text-right">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
