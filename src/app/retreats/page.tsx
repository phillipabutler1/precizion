import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/button";
import { PageHero, Section, Ticks } from "@/components/page-parts";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pilates and Yoga Retreats for Women",
  description:
    "A women-only Pilates and yoga retreat in the Algarve, Portugal, with chartered physiotherapist Phillipa Butler, plus day retreats near Lincoln.",
};

const included = [
  "7 nights in an ensuite room at One Life Lodge",
  "Three plant-based meals a day, cooked by the lodge chef",
  "Two or three movement sessions a day with Phillipa",
  "Time for walks, the beach, the pool and rest",
];

export default function RetreatsPage() {
  return (
    <>
      <PageHero
        title="Retreats"
        intro="A week away for movement, good food and rest, in a small group of women led by a chartered physiotherapist."
        image={{
          src: "/images/algarve-lodge-pool.jpg",
          alt: "The pool and gardens at One Life Lodge in the Algarve",
          width: 1600,
          height: 1067,
        }}
      >
        <Button href={site.links.retreatBooking}>Book your place</Button>
      </PageHero>

      {/* TODO: confirm dates and price are still current */}
      <Section title="ONE LIFE Retreat, Algarve">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <dl className="grid grid-cols-2 gap-3">
              {[
                ["When", "10 to 17 September 2027"],
                ["Where", "Burgau, near Lagos, Portugal"],
                ["Price", "From £1,475"],
                ["Who", "Women, all levels welcome"],
              ].map(([k, v]) => (
                <div key={k} className="rounded-2xl bg-blush p-4">
                  <dt className="text-sm text-ink-soft">{k}</dt>
                  <dd className="mt-1 font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
            <h3 className="mt-10 text-2xl">What&apos;s included</h3>
            <div className="mt-4">
              <Ticks items={included} />
            </div>
            <p className="mt-6 text-base text-ink-soft">
              Flights to Faro, transfers and travel insurance are not included.
            </p>
          </div>
          <div className="grid gap-3">
            <Image
              src="/images/algarve-sea-view.jpg"
              alt="Sun loungers on a terrace looking out to sea"
              width={1600}
              height={1196}
              sizes="(min-width: 768px) 45vw, 100vw"
              className="aspect-[4/3] w-full rounded-3xl object-cover"
            />
            <Image
              src="/images/algarve-terrace.jpg"
              alt="The terrace and pool at One Life Lodge"
              width={1600}
              height={1067}
              sizes="(min-width: 768px) 45vw, 100vw"
              className="aspect-[16/9] w-full rounded-3xl object-cover"
            />
          </div>
        </div>
      </Section>

      <Section
        title="Booking and cancellations"
        intro="A £500 deposit secures your place and is non-refundable. The balance is due 12 weeks before the retreat, and there are no refunds after that, so please take out travel insurance. Full terms are sent when you book."
        tint
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href={site.links.retreatBooking}>Book your place</Button>
          <Button href={`mailto:${site.contact.email}?subject=Retreat`} variant="secondary">
            Ask a question
          </Button>
        </div>
      </Section>

      {/* TODO: confirm the 16 May 2027 day retreat, its time, place and price */}
      <Section
        title="Can't get away for a week?"
        intro="Day retreats near Lincoln give you a full day of Pilates, yoga and relaxation, with lunch included. The next one is on 16 May 2027."
      >
        <Button href={`mailto:${site.contact.email}?subject=Day retreat`} variant="secondary">
          Ask about the day retreat
        </Button>
      </Section>
    </>
  );
}
