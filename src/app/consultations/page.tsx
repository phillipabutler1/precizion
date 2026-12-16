import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/button";
import { CtaBand, PageHero, PriceCards, Section, Ticks } from "@/components/page-parts";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Physiotherapy Consultations in Lincoln and Online",
  description:
    "One-to-one sessions with chartered physiotherapist Phillipa Butler for back pain, injuries and a programme built around your body.",
};

const helpsWith = [
  "Back, neck and shoulder pain",
  "Stiff hips and knees",
  "Getting back to exercise after an injury",
  "Strength, balance and bone health through menopause",
  "Starting Pilates safely if you have a medical condition",
];

const steps = [
  "We talk through your history, what hurts and what you'd like to get back to.",
  "Phillipa looks at how you move and explains what she finds in plain language.",
  "You leave with a short exercise plan to start straight away.",
];

// TODO: confirm prices. The old site listed different online package prices.
const prices = [
  {
    name: "First consultation",
    price: "£75",
    detail: "A full assessment and your personal exercise plan.",
    cta: "Book",
    href: site.links.bookConsultation,
    featured: true,
  },
  {
    name: "Follow-up",
    price: "£60",
    detail: "Review your progress and move your plan on.",
    cta: "Book",
    href: site.links.bookConsultation,
  },
];

export default function ConsultationsPage() {
  return (
    <>
      <PageHero
        title="One-to-one consultations"
        intro="Time with a chartered physiotherapist to understand what's going on and what to do about it. In person near Lincoln, or online."
        image={{
          src: "/images/phillipa-consultation.jpg",
          alt: "Phillipa smiling during a one-to-one session",
          width: 1600,
          height: 1067,
        }}
      >
        <Button href={site.links.bookConsultation}>Book a consultation</Button>
      </PageHero>

      <Section title="What it can help with">
        <div className="grid gap-10 md:grid-cols-2">
          <Ticks items={helpsWith} />
          <div>
            <h3 className="text-2xl">Your first session</h3>
            <ol className="mt-4 space-y-4">
              {steps.map((s, i) => (
                <li key={s} className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blush font-display font-bold text-rose-deep">
                    {i + 1}
                  </span>
                  <span className="pt-1">{s}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      <Section title="Prices" tint>
        <div className="max-w-3xl">
          <PriceCards prices={prices} />
        </div>
      </Section>

      <section className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-16 sm:px-8 md:grid-cols-[0.8fr_1fr] md:py-24">
        <Image
          src="/images/consultation-bridge-block.jpg"
          alt="Phillipa demonstrating a supported bridge with a yoga block"
          width={1600}
          height={1067}
          sizes="(min-width: 768px) 40vw, 100vw"
          className="aspect-[4/3] w-full rounded-3xl object-cover"
        />
        <div>
          <h2 className="text-[2rem] sm:text-4xl">Then join a class</h2>
          <p className="mt-4 text-lg text-ink-soft">
            Many people start with a consultation, then carry on in a small class where Phillipa already
            knows what suits them.
          </p>
          <Button href={site.links.classes} variant="secondary" className="mt-6">
            See the classes
          </Button>
        </div>
      </section>

      <CtaBand
        title="Not sure where to start?"
        text="Book a first consultation and leave with a plan."
        cta="Book a consultation"
        href={site.links.bookConsultation}
      />
    </>
  );
}
