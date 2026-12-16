import Image from "next/image";
import Link from "next/link";
import { Button, TextLink } from "@/components/button";
import { GhlFormEmbed } from "@/components/ghl-form-embed";
import { Timetable } from "@/components/timetable";
import { credentials, site } from "@/lib/site";

const benefits = [
  {
    title: "Move with less pain",
    text: "Gentle, progressive exercise chosen by a physiotherapist, so you build strength without flaring things up.",
  },
  {
    title: "Get back to what you love",
    text: "Walking, gardening, playing with grandchildren, travelling. Classes are built around the everyday things that matter.",
  },
  {
    title: "Enjoy exercise again",
    text: "No gym intimidation and no pressure. Friendly classes where every move comes with an easier and a harder option.",
  },
  {
    title: "Feel strong through menopause",
    text: "Strength, balance and mobility work for the changes midlife brings, from stiff joints to bone health.",
  },
];

const offers = [
  {
    title: "Live online classes",
    text: "Pilates and yoga on Zoom, live with Phillipa, from your own living room. Your first class is free.",
    href: site.links.freeClass,
    cta: "Book your free class",
    image: "/images/online-class-at-home.jpg",
    alt: "Phillipa exercising with hand weights in her kitchen, following a class on her laptop",
  },
  {
    title: "Pilates near Lincoln",
    text: "Small in-person classes in Bassingham and Carlton le Moorland, where a physio can adjust each exercise for you.",
    href: site.links.classes,
    cta: "See the timetable",
    image: "/images/pilates-band-kneeling.jpg",
    alt: "Phillipa kneeling on a mat, stretching with a resistance band",
  },
  {
    title: "One-to-one consultations",
    text: "A private session in person or online for back pain, an injury, or a programme designed around your body.",
    href: site.links.consultation,
    cta: "Book a consultation",
    image: "/images/consultation-bridge-block.jpg",
    alt: "Phillipa demonstrating a supported single-leg bridge using a yoga block",
  },
  {
    title: "Video library membership",
    text: "On-demand Pilates, yoga and mindful movement classes to follow whenever it suits you.",
    href: site.links.membership,
    cta: "Explore membership",
    image: "/images/video-library-lunge.jpg",
    alt: "Phillipa in a low lunge with her hands together",
  },
];

const resetPoints = [
  "One short video a day for five days",
  "No equipment and no gym needed",
  "Planned by a chartered physiotherapist",
  "Yours to keep and repeat",
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="overflow-hidden bg-blush">
        <div className="mx-auto grid max-w-6xl items-center gap-6 px-5 pt-8 sm:px-8 md:grid-cols-[1.1fr_1fr] md:gap-8 md:pt-16">
          <div className="md:pb-20">
            <p className="text-base font-semibold text-rose-deep sm:text-lg">
              Pilates and yoga with a chartered physiotherapist
            </p>
            <h1 className="mt-3 text-[2.5rem] leading-[1.05] sm:text-6xl lg:text-[4.25rem]">
              Movement to make midlife the time of your life
            </h1>
            <p className="mt-5 max-w-xl text-lg text-ink-soft sm:text-xl">
              Get stronger, move more comfortably and feel at home in your body again. Classes online and
              near Lincoln, led by Phillipa Butler.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button href={site.links.reset}>Start the free 5-Day Reset</Button>
              <Button href={site.links.freeClass} variant="secondary">
                Book your free class
              </Button>
            </div>
            <div className="mt-7 flex items-center gap-3">
              <Image
                src="/images/phillipa-laughing.jpg"
                alt=""
                width={96}
                height={96}
                className="h-12 w-12 rounded-full object-cover ring-2 ring-white"
              />
              <p className="text-base leading-snug">
                <span className="font-bold">Phillipa Butler MSc MCSP</span>
                <br />
                <span className="text-ink-soft">HCPC-registered physiotherapist</span>
              </p>
            </div>
          </div>

          {/* The logo's two triangles, scaled up as a stage for Phillipa */}
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[19rem] sm:max-w-md md:max-w-none">
            <svg
              viewBox="40 30 460 620"
              className="absolute inset-0 h-full w-full"
              preserveAspectRatio="xMidYMax meet"
              aria-hidden="true"
            >
              <polygon className="hero-mark-top" points="60,40 470,40 330,210 60,210" fill="#F780BE" />
              <polygon className="hero-mark-bottom" points="60,210 480,210 60,640" fill="#DA477E" />
            </svg>
            <Image
              src="/images/phillipa-standing-reach.png"
              alt="Phillipa Butler in a standing yoga pose, reaching one arm up"
              width={821}
              height={1000}
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 768px) 45vw, 90vw"
              className="relative h-full w-full object-contain object-bottom"
            />
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-28">
        <div className="max-w-2xl">
          <h2 className="text-[2rem] sm:text-5xl">Movement is medicine</h2>
          <p className="mt-4 text-lg text-ink-soft sm:text-xl">
            Midlife can bring new aches, stiffness and changes you didn&apos;t expect. The right kind of
            movement helps you stay strong, steady and active for years to come.
          </p>
        </div>
        <ul className="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2 md:mt-12 md:gap-y-10">
          {benefits.map((b) => (
            <li key={b.title} className="flex gap-4">
              <svg viewBox="0 0 20 24" className="mt-1.5 h-6 w-5 shrink-0" aria-hidden="true">
                <polygon points="0,0 20,0 0,24" fill="#DA477E" />
              </svg>
              <div>
                <h3 className="text-2xl">{b.title}</h3>
                <p className="mt-2 text-ink-soft">{b.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* 5-Day Reset: the main offer, so it sits high on the page */}
      <section id="five-day-reset" className="scroll-mt-20 bg-blush py-16 md:py-28">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-5 sm:px-8 md:grid-cols-[1fr_1.1fr] md:gap-14">
          <div>
            <p className="text-base font-semibold text-rose-deep">Free, five days, no equipment</p>
            <h2 className="mt-2 text-[2rem] sm:text-5xl">Strong for Life: your 5-Day Reset</h2>
            <p className="mt-4 text-lg text-ink-soft sm:text-xl">
              A short video each day to help you loosen up, get stronger and feel more energised. Do it at
              home, in your own time.
            </p>
            {/* TODO: confirm these match what the Reset includes */}
            <ul className="mt-8 space-y-3">
              {resetPoints.map((d) => (
                <li key={d} className="flex items-center gap-3">
                  <svg viewBox="0 0 20 24" className="h-5 w-4 shrink-0" aria-hidden="true">
                    <polygon points="0,0 20,0 0,24" fill="#DA477E" />
                  </svg>
                  <span className="font-semibold">{d}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <Image
              src="/images/strong-for-life-reset.png"
              alt="The Strong for Life 5-Day Healthy Ageing Plan shown on a phone"
              width={512}
              height={800}
              sizes="160px"
              className="absolute -top-10 right-2 z-10 hidden w-36 rotate-6 rounded-2xl shadow-xl lg:block"
            />
            <GhlFormEmbed formId={site.ghl.resetFormId} title="Sign up for the free 5-Day Reset" />
            <p className="mt-4 text-base text-ink-soft">
              We&apos;ll email you the Reset and occasional movement tips. You can unsubscribe at any time.
              Read our <TextLink href={site.links.privacy}>privacy policy</TextLink>.
            </p>
          </div>
        </div>
      </section>

      {/* Ways to work together */}
      <section className="bg-studio py-16 md:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 className="max-w-2xl text-[2rem] sm:text-5xl">Ways to move with Phillipa</h2>
          <p className="mt-4 max-w-2xl text-lg text-ink-soft sm:text-xl">
            Join a class, come for a one-to-one session, or follow along at home whenever it suits you.
          </p>
          {/* Swipeable on phones, four-up grid on larger screens */}
          <ul
            aria-label="Ways to work with Phillipa"
            className="-mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-4 [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 md:mx-0 md:mt-12 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-4"
          >
            {offers.map((o) => (
              <li
                key={o.title}
                className="flex w-[80%] shrink-0 snap-start flex-col overflow-hidden rounded-3xl bg-white sm:w-[45%] md:w-auto"
              >
                <Image
                  src={o.image}
                  alt={o.alt}
                  width={600}
                  height={500}
                  sizes="(min-width: 1024px) 25vw, (min-width: 768px) 45vw, 80vw"
                  className="aspect-[6/5] w-full object-cover"
                />
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="text-2xl">{o.title}</h3>
                  <p className="mt-2 flex-1 text-base text-ink-soft">{o.text}</p>
                  <Link
                    href={o.href}
                    className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-blush px-5 text-base font-bold text-rose-deep hover:bg-pink hover:text-white"
                  >
                    {o.cta}
                  </Link>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-sm text-ink-soft md:hidden" aria-hidden="true">
            Swipe to see all four
          </p>
        </div>
      </section>

      {/* This week's classes */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-28">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-[2rem] sm:text-5xl">Classes this week</h2>
            <p className="mt-4 text-lg text-ink-soft sm:text-xl">
              Live online, or in person in Bassingham and Carlton le Moorland, just outside Lincoln.
            </p>
          </div>
          <TextLink href={site.links.classes} className="shrink-0">
            Full timetable and prices
          </TextLink>
        </div>
        <div className="mt-8 rounded-3xl bg-studio p-3 sm:p-4">
          <Timetable compact />
        </div>
      </section>

      {/* Meet Phillipa */}
      <section id="meet-phillipa" className="scroll-mt-20 bg-blush py-16 md:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 sm:px-8 md:grid-cols-[1fr_0.8fr] md:gap-12">
          <div className="order-2 md:order-1">
            <h2 className="text-[2rem] sm:text-5xl">Meet Phillipa</h2>
            {/* TODO: replace with Phillipa's own words */}
            <p className="mt-4 text-lg text-ink-soft sm:text-xl">
              I&apos;m a chartered physiotherapist with many years in the NHS and private practice, and a
              Pilates and yoga teacher. I help women in midlife beat pain, feel stronger and get back to
              the things they love.
            </p>
            <p className="mt-4 text-ink-soft">
              Every class is planned with a physio&apos;s eye, so you get exercise that is safe for your body
              and still challenging enough to make a difference.
            </p>
            <ul className="mt-8 grid grid-cols-2 gap-3">
              {credentials.map((c) => (
                <li key={c} className="rounded-2xl bg-white px-4 py-3 text-base font-semibold">
                  {c}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <TextLink href={site.links.consultation}>Book a consultation with Phillipa</TextLink>
            </div>
          </div>
          <Image
            src="/images/phillipa-butler-headshot.jpg"
            alt="Portrait of Phillipa Butler, smiling"
            width={1200}
            height={1800}
            sizes="(min-width: 768px) 38vw, 100vw"
            className="order-1 mx-auto aspect-[4/5] w-full max-w-sm rounded-3xl object-cover object-top md:order-2 md:max-w-none"
          />
        </div>
      </section>

      {/* Retreats */}
      <section className="relative isolate md:py-36">
        <div className="relative h-72 sm:h-96 md:absolute md:inset-0 md:h-auto">
          <Image
            src="/images/tara-pool.jpg"
            alt="A pool surrounded by olive trees and rolling hills at the Tara retreat in Italy"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="relative mx-auto -mt-16 max-w-6xl px-5 sm:px-8 md:mt-0">
          <div className="max-w-md rounded-3xl bg-white p-7 shadow-[0_20px_50px_-20px_rgba(59,34,48,0.35)] sm:p-10">
            <h2 className="text-[2rem] sm:text-4xl">Retreats</h2>
            <p className="mt-4 text-ink-soft">
              Women-only movement retreats in Italy and Portugal, plus day retreats near Lincoln. Daily
              Pilates and yoga, good food and time to rest.
            </p>
            <TextLink href={site.links.retreats} className="mt-6 inline-block">
              See upcoming retreats
            </TextLink>
          </div>
        </div>
      </section>

      {/* Testimonials: placeholders until real, permitted quotes are added */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-28">
        <h2 className="text-[2rem] sm:text-5xl">What clients say</h2>
        <ul className="-mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 [scrollbar-width:none] sm:-mx-8 sm:px-8 md:mx-0 md:mt-10 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0">
          {[1, 2, 3].map((n) => (
            <li
              key={n}
              className="w-[80%] shrink-0 snap-start rounded-3xl border-2 border-dashed border-ink/20 p-6 text-base text-ink-soft md:w-auto"
              role="note"
            >
              Add a real client quote and first name here, with their permission.
            </li>
          ))}
        </ul>
      </section>

      {/* Podcast */}
      <section className="bg-studio py-16 md:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 md:grid-cols-2">
          <Image
            src="/images/moving-through-menopause-podcast-wide.png"
            alt="Moving Through Menopause with Phillipa Butler, menopause physio"
            width={1600}
            height={900}
            sizes="(min-width: 768px) 45vw, 100vw"
            className="w-full rounded-3xl"
          />
          <div>
            <h2 className="text-[2rem] sm:text-5xl">Moving Through Menopause</h2>
            <p className="mt-4 text-lg text-ink-soft sm:text-xl">
              Phillipa&apos;s podcast, with doctors, physios, nutritionists and coaches on staying active,
              strong and well through menopause and beyond.
            </p>
            <TextLink href={site.links.podcast} className="mt-6 inline-block">
              Listen to the podcast
            </TextLink>
          </div>
        </div>
      </section>

      {/* Final call to action */}
      <section className="bg-rose-deep text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 py-16 sm:px-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-[2rem] sm:text-4xl">Your first online class is free</h2>
            <p className="mt-3 text-lg text-white/90 sm:text-xl">
              Try a live class with Phillipa and see how it feels.
            </p>
          </div>
          <Button href={site.links.freeClass} variant="light" className="w-full shrink-0 sm:w-auto">
            Book your free class
          </Button>
        </div>
      </section>
    </>
  );
}
