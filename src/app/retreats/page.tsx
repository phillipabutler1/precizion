import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/button";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pilates and Yoga Retreats for Women",
  description:
    "Women-only Pilates and yoga retreats with physiotherapist Phillipa Butler, in Italy and with day retreats near Lincoln.",
};

const gallery = [
  { src: "/images/tara-pool.jpg", alt: "A pool among olive trees and hills at Tara Nature Retreat", w: 1000, h: 667 },
  { src: "/images/tara-pergola.jpg", alt: "An outdoor dining table under a wooden pergola", w: 1000, h: 667 },
  { src: "/images/tara-bedroom.jpg", alt: "A bright bedroom with beamed ceiling and terracotta floor", w: 1000, h: 750 },
];

const included = [
  "Daily Pilates and yoga with Phillipa",
  "Time to rest, walk and explore",
  "Shared meals with the group",
  "A small, women-only group",
];

export default function RetreatsPage() {
  return (
    <>
      <section className="relative isolate">
        <div className="relative h-[55vh] min-h-80">
          <Image
            src="/images/tara-yoga-deck.jpg"
            alt="A wooden yoga deck under the trees at Tara Nature Retreat in Italy"
            fill
            loading="eager"
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="relative mx-auto -mt-24 max-w-6xl px-5 sm:px-8">
          <div className="max-w-xl rounded-3xl bg-white p-7 shadow-[0_20px_50px_-20px_rgba(59,34,48,0.35)] sm:p-10">
            <h1 className="text-[2.5rem] leading-[1.05] sm:text-5xl">Retreats</h1>
            <p className="mt-4 text-lg text-ink-soft">
              Step away from everyday life for movement, good food and rest, in a small group of women led by a
              chartered physiotherapist.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-2 md:py-24">
        <div>
          <h2 className="text-[2rem] sm:text-4xl">Tara Nature Retreat, Italy</h2>
          <p className="mt-4 text-lg text-ink-soft">
            A week in the green hills of central Italy, with a yoga deck in the trees, a pool among the olive
            groves and simple, characterful rooms.
          </p>
          <ul className="mt-6 space-y-3">
            {included.map((i) => (
              <li key={i} className="flex items-center gap-3">
                <svg viewBox="0 0 20 24" className="h-5 w-4 shrink-0" aria-hidden="true">
                  <polygon points="0,0 20,0 0,24" fill="#DA477E" />
                </svg>
                <span className="font-semibold">{i}</span>
              </li>
            ))}
          </ul>
          {/* TODO: add next dates and price once confirmed */}
          <p className="mt-6 rounded-2xl bg-blush p-4 text-base">
            Next retreat dates are coming soon. Register your interest to hear first.
          </p>
          <div className="mt-6">
            <Button href={site.links.contact}>Register your interest</Button>
          </div>
        </div>
        <ul className="grid grid-cols-2 gap-3">
          {gallery.map((g, i) => (
            <li key={g.src} className={i === 0 ? "col-span-2" : ""}>
              <Image
                src={g.src}
                alt={g.alt}
                width={g.w}
                height={g.h}
                sizes="(min-width: 768px) 25vw, 50vw"
                className={`w-full rounded-2xl object-cover ${i === 0 ? "aspect-[16/9]" : "aspect-square"}`}
              />
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-studio py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 className="text-[2rem] sm:text-4xl">Day retreats near Lincoln</h2>
          <p className="mt-4 max-w-2xl text-lg text-ink-soft">
            A full day of Pilates, yoga and relaxation with lunch included, close to home. Perfect if you
            can&apos;t get away for a week.
          </p>
          {/* TODO: add next day retreat date, time and price */}
          <div className="mt-6">
            <Button href={site.links.contact} variant="secondary">
              Ask about the next day retreat
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
        <h2 className="text-[2rem] sm:text-4xl">Booking and cancellations</h2>
        <p className="mt-4 max-w-2xl text-ink-soft">
          A deposit secures your place, with the balance due before the retreat. Deposits are non-refundable,
          so we strongly recommend travel insurance. Full terms are sent when you book.
        </p>
      </section>
    </>
  );
}
