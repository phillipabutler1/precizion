import type { Metadata } from "next";
import { Button, TextLink } from "@/components/button";
import { CtaBand, PageHero, PriceCards, Section } from "@/components/page-parts";
import { Timetable } from "@/components/timetable";
import { site, venues } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pilates Classes near Lincoln and Online",
  description:
    "Physiotherapist-led Pilates and yoga classes in Bassingham, Carlton le Moorland and live on Zoom. Your first online class is free.",
};

// TODO: confirm with Phillipa. Simplified from the old site's price list.
const prices = [
  {
    name: "Try a class",
    price: "£12",
    per: "a class",
    detail: "Pay as you go. Your first online class is free.",
    cta: "Book a class",
    href: site.links.bookClass,
  },
  {
    name: "Membership",
    price: "£33",
    per: "a month",
    detail: "One class a week, plus recordings of your class to catch up any time.",
    cta: "Join",
    href: site.links.joinMembership,
    featured: true,
  },
  {
    name: "Unlimited",
    price: "£43",
    per: "a month",
    detail: "Every live class, every week, plus all recordings.",
    cta: "Join",
    href: site.links.joinMembership,
  },
];

export default function ClassesPage() {
  return (
    <>
      <PageHero
        title="Pilates classes near Lincoln and online"
        intro="Small, friendly classes led by a chartered physiotherapist. Every exercise has an easier and a harder option, so you work at your level."
        image={{
          src: "/images/phillipa-plank-studio.jpg",
          alt: "Phillipa holding a plank on a yoga mat",
          width: 1600,
          height: 1067,
        }}
      >
        <Button href={site.links.freeClass}>Book your free online class</Button>
      </PageHero>

      <Section
        title="Weekly timetable"
        intro="Classes run 44 weeks a year, with breaks for school holidays."
      >
        <div className="rounded-3xl bg-studio p-3 sm:p-4">
          <Timetable />
        </div>
        <p className="mt-6 text-ink-soft">
          New to Pilates? Start with Beginner Pilates. Managing pain or an injury?{" "}
          <TextLink href={site.links.consultation}>Book a consultation first</TextLink>.
        </p>
      </Section>

      <Section title="Prices" tint>
        <PriceCards prices={prices} />
      </Section>

      <Section title="Where classes happen">
        <ul className="divide-y divide-ink/10 border-y border-ink/10">
          {venues.map((v) => (
            <li key={v.name} className="flex flex-col gap-1 py-5 sm:flex-row sm:justify-between">
              <span className="font-display text-xl font-bold">{v.name}</span>
              <span className="text-ink-soft">{v.postcode}</span>
            </li>
          ))}
          <li className="flex flex-col gap-1 py-5 sm:flex-row sm:justify-between">
            <span className="font-display text-xl font-bold">Online</span>
            <span className="text-ink-soft">Live on Zoom, from home</span>
          </li>
        </ul>
      </Section>

      <CtaBand
        title="Your first online class is free"
        text="Try a live class with Phillipa and see how it feels."
        cta="Book your free class"
        href={site.links.freeClass}
      />
    </>
  );
}
