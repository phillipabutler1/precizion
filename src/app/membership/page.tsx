import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/button";
import { CtaBand, PageHero, Section, Ticks } from "@/components/page-parts";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pilates and Yoga Video Library",
  description:
    "Over 100 Pilates, yoga and mindful movement videos from chartered physiotherapist Phillipa Butler, to follow at home whenever suits you.",
};

const features = [
  "Over 100 Pilates, yoga and mindful movement classes",
  "Beginner and improver levels",
  "Short sessions and full classes, so you can fit it around your day",
  "Watch on your phone, tablet, laptop or TV",
];

export default function MembershipPage() {
  return (
    <>
      <PageHero
        title="The video library"
        intro="Phillipa's classes on demand, so you can move at home whenever it suits you."
        image={{
          src: "/images/video-library-lunge.jpg",
          alt: "Phillipa in a low lunge with her hands together",
          width: 1200,
          height: 750,
        }}
      >
        <Button href={site.links.videoTrial}>Start your free trial</Button>
      </PageHero>

      <Section title="What you get">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <Ticks items={features} />
          <Image
            src="/images/video-library-tv.jpg"
            alt="A Precizion class playing on a living room TV"
            width={1000}
            height={1000}
            sizes="(min-width: 768px) 40vw, 100vw"
            className="aspect-square w-full max-w-md rounded-3xl object-cover"
          />
        </div>
      </Section>

      {/* TODO: confirm price and trial length (old site shows 3 and 7 days) */}
      <Section title="£40 a month" intro="Full access to every video. Try it free first, and cancel any time." tint>
        <Button href={site.links.videoTrial}>Start your free trial</Button>
      </Section>

      <CtaBand
        title="Prefer to move with others?"
        text="Join a live class online and get recordings included."
        cta="See the classes"
        href={site.links.classes}
      />
    </>
  );
}
