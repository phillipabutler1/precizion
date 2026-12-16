import type { Metadata } from "next";
import Image from "next/image";
import { Button, TextLink } from "@/components/button";
import { Timetable } from "@/components/timetable";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pilates and Yoga Classes near Lincoln and Online",
  description:
    "Physiotherapist-led Pilates and yoga classes in Bassingham, Carlton le Moorland and live online. Your first online class is free.",
};

const types = [
  {
    title: "Beginner Pilates",
    text: "Start here if you're new to Pilates or coming back after a break. We build the basics slowly and safely.",
  },
  {
    title: "Mixed Ability Pilates",
    text: "For anyone who knows the basics. Every exercise has an easier and a harder option, so you work at your level.",
  },
  {
    title: "Hatha Yoga",
    text: "A calm, mixed-ability class with stretching, strength and breathing, ending with relaxation.",
  },
];

const venues = [
  { name: "Bassingham", detail: "In-person Pilates on Thursday mornings" },
  { name: "Carlton le Moorland Village Hall", detail: "In-person Pilates on Wednesdays and Thursday evenings" },
  { name: "Online on Zoom", detail: "Live classes from home on Monday, Tuesday and Friday" },
];

export default function ClassesPage() {
  return (
    <>
      <section className="bg-blush">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-12 sm:px-8 md:grid-cols-[1.2fr_1fr] md:py-20">
          <div>
            <h1 className="text-[2.5rem] leading-[1.05] sm:text-6xl">Pilates and yoga classes</h1>
            <p className="mt-5 max-w-xl text-lg text-ink-soft sm:text-xl">
              Small, friendly classes led by a chartered physiotherapist, in villages just outside Lincoln and
              live online.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button href={site.links.freeClass}>Book your free online class</Button>
              <Button href="#timetable" variant="secondary">
                See the timetable
              </Button>
            </div>
          </div>
          <Image
            src="/images/phillipa-plank-studio.jpg"
            alt="Phillipa holding a plank on a yoga mat"
            width={1600}
            height={1067}
            loading="eager"
            sizes="(min-width: 768px) 45vw, 100vw"
            className="aspect-[4/3] w-full rounded-3xl object-cover"
          />
        </div>
      </section>

      <section id="timetable" className="scroll-mt-20 mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
        <h2 className="text-[2rem] sm:text-5xl">Weekly timetable</h2>
        <p className="mt-4 max-w-2xl text-lg text-ink-soft">
          Classes run in term blocks. Check the holiday dates when you book, as there are no classes in some
          weeks. {/* TODO: link the current holiday dates */}
        </p>
        <div className="mt-8 rounded-3xl bg-studio p-3 sm:p-4">
          <Timetable />
        </div>
      </section>

      <section className="bg-studio py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 className="text-[2rem] sm:text-5xl">Which class is right for me?</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {types.map((t) => (
              <li key={t.title} className="rounded-3xl bg-white p-6">
                <h3 className="text-2xl">{t.title}</h3>
                <p className="mt-2 text-ink-soft">{t.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-ink-soft">
            Not sure, or managing pain or an injury?{" "}
            <TextLink href={site.links.consultation}>Book a consultation first</TextLink>.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
        <h2 className="text-[2rem] sm:text-5xl">Where classes happen</h2>
        <ul className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
          {venues.map((v) => (
            <li key={v.name} className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="text-xl">{v.name}</h3>
              <p className="text-ink-soft">{v.detail}</p>
            </li>
          ))}
        </ul>
        {/* TODO: add venue addresses and parking notes */}
      </section>

      <section className="bg-rose-deep text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 py-16 sm:px-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-[2rem] sm:text-4xl">Try your first online class free</h2>
            <p className="mt-3 text-lg text-white/90">Use the code FIRSTFREE when you book.</p>
          </div>
          <Button href={site.links.freeClass} variant="light" className="w-full sm:w-auto">
            Book your free class
          </Button>
        </div>
      </section>
    </>
  );
}
