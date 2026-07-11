import Reveal from "@/components/Reveal";
import WordReveal from "@/components/WordReveal";
import { getProfile } from "@/lib/data";
import ContactForm from "@/components/ContactForm";

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const profile = await getProfile();

  return (
    <div className="mx-auto max-w-7xl px-6 pt-28 pb-16 md:pt-36 md:pb-24">
      <Reveal>
        <p className="label">Contact</p>
      </Reveal>
      <WordReveal
        as="h1"
        text="Let's talk property."
        className="mt-4 font-serif text-5xl md:text-6xl block"
      />

      <div className="mt-10 md:mt-16 grid gap-10 lg:gap-16 lg:grid-cols-2">
        <div>
          <Reveal>
            <p className="leading-relaxed text-sand max-w-md">
              Whether you&apos;re buying your first home, hunting for the right
              rental, or ready to sell, send a message and David will get back
              to you, usually the same day.
            </p>
          </Reveal>

          <div className="mt-12 space-y-6">
            {profile.phone && (
              <Reveal delay={100}>
                <p className="label">Phone</p>
                <p className="mt-2 text-lg">{profile.phone}</p>
              </Reveal>
            )}
            {profile.email && (
              <Reveal delay={200}>
                <p className="label">Email</p>
                <a
                  href={`mailto:${profile.email}`}
                  className="link-underline mt-2 inline-block text-lg"
                >
                  {profile.email}
                </a>
              </Reveal>
            )}
            {profile.whatsapp && (
              <Reveal delay={300}>
                <p className="label">WhatsApp</p>
                <a
                  href={`https://wa.me/${profile.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline mt-2 inline-block text-lg"
                >
                  Message David on WhatsApp →
                </a>
              </Reveal>
            )}
          </div>
        </div>

        <Reveal delay={200}>
          <div className="bg-coal border border-cream/10 p-8 md:p-10">
            <h2 className="font-serif italic text-2xl">Send a Message</h2>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
