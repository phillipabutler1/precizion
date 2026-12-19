import type { Metadata } from "next";
import { Button } from "@/components/button";
import { CtaBand, PageHero, PriceCards, Section } from "@/components/page-parts";
import { FaqList } from "@/components/faq";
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

// TODO: confirm the minimum membership term (old FAQ says 3 months, old terms only mention 30 days' notice)
const faqs = [
  {
    q: "I've never done Pilates. Can I join?",
    a: "Yes. Start with Beginner Pilates, where we build the basics slowly. If you have pain, an injury or a medical condition, check with your GP or physiotherapist before you start, and tell Phillipa on your health form so she can adapt the exercises for you.",
  },
  {
    q: "What do I need to do before my first class?",
    a: "When you book, you'll fill in a short health form. Tell us about any changes to your health so Phillipa can adapt the exercises for you.",
  },
  {
    q: "How do online classes work?",
    a: "You'll get an email with a Zoom link. You just need a mat, a little space and a phone, tablet or laptop where you can see the screen.",
  },
  {
    q: "What if I miss a class?",
    a: "Members get a recording of their class, so you can catch up at home whenever suits you.",
  },
  {
    q: "How do I cancel my membership?",
    a: "Email us with 30 days' notice. There's no other paperwork.",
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
          New to Pilates? Start with Beginner Pilates. Managing pain or an injury? Check with your GP or
          physiotherapist before you start.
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

      <Section title="Questions" tint>
        <FaqList items={faqs} />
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
