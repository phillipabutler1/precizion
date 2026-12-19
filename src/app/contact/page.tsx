import type { Metadata } from "next";
import { Button } from "@/components/button";
import { PageHero, Section } from "@/components/page-parts";
import { site, venues } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Phillipa Butler at Precizion Pilates & Yoga, Lincoln.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Get in touch"
        intro="Questions about classes, the video library or retreats? Phillipa will get back to you."
      >
        <Button href={`mailto:${site.contact.email}`}>Email {site.contact.email}</Button>
        {site.contact.whatsapp && (
          <Button href={`https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent("Hi Phillipa, my name is ")}`} variant="secondary">
            Message on WhatsApp
          </Button>
        )}
      </PageHero>

      <Section title="Class venues">
        <ul className="grid gap-4 md:grid-cols-2">
          {venues.map((v) => (
            <li key={v.name} className="rounded-3xl bg-studio p-6">
              <h3 className="text-xl">{v.name}</h3>
              <p className="mt-1 text-ink-soft">Lincoln {v.postcode}</p>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(v.name + " " + v.postcode)}`}
                className="mt-4 inline-block font-bold text-rose-deep underline decoration-pink decoration-2 underline-offset-4"
              >
                Open in Google Maps
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
