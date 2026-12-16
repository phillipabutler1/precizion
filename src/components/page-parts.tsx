import Image from "next/image";
import type { ReactNode } from "react";
import { Button } from "@/components/button";

/** Page header: title, one line of intro, optional actions and photo. */
export function PageHero({
  title,
  intro,
  children,
  image,
}: {
  title: string;
  intro: string;
  children?: ReactNode;
  image?: { src: string; alt: string; width: number; height: number };
}) {
  return (
    <section className="bg-blush">
      <div
        className={`mx-auto grid max-w-6xl items-center gap-8 px-5 py-12 sm:px-8 md:py-20 ${image ? "md:grid-cols-[1.1fr_1fr]" : ""}`}
      >
        <div>
          <h1 className="text-[2.5rem] leading-[1.05] sm:text-6xl">{title}</h1>
          <p className="mt-5 max-w-xl text-lg text-ink-soft sm:text-xl">{intro}</p>
          {children && <div className="mt-7 flex flex-col gap-3 sm:flex-row">{children}</div>}
        </div>
        {image && (
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            loading="eager"
            sizes="(min-width: 768px) 45vw, 100vw"
            className="aspect-[4/3] w-full rounded-3xl object-cover"
          />
        )}
      </div>
    </section>
  );
}

export type Price = {
  name: string;
  price: string;
  per?: string;
  detail: string;
  cta: string;
  href: string;
  featured?: boolean;
};

/** Up to three clear choices. The featured one gets the solid button. */
export function PriceCards({ prices }: { prices: Price[] }) {
  return (
    <ul className="grid gap-4 md:grid-cols-3">
      {prices.map((p) => (
        <li
          key={p.name}
          className={`flex flex-col rounded-3xl p-6 ${p.featured ? "bg-white ring-2 ring-rose-deep" : "bg-white"}`}
        >
          <h3 className="text-xl">{p.name}</h3>
          <p className="mt-3">
            <span className="font-display text-4xl font-bold">{p.price}</span>
            {p.per && <span className="text-ink-soft"> {p.per}</span>}
          </p>
          <p className="mt-3 flex-1 text-base text-ink-soft">{p.detail}</p>
          <Button href={p.href} variant={p.featured ? "primary" : "secondary"} className="mt-6">
            {p.cta}
          </Button>
        </li>
      ))}
    </ul>
  );
}

export function Section({
  title,
  intro,
  tint = false,
  children,
}: {
  title: string;
  intro?: string;
  tint?: boolean;
  children?: ReactNode;
}) {
  return (
    <section className={tint ? "bg-studio" : ""}>
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
        <h2 className="max-w-2xl text-[2rem] sm:text-5xl">{title}</h2>
        {intro && <p className="mt-4 max-w-2xl text-lg text-ink-soft">{intro}</p>}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}

export function Ticks({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((i) => (
        <li key={i} className="flex items-start gap-3">
          <svg viewBox="0 0 20 24" className="mt-1 h-5 w-4 shrink-0" aria-hidden="true">
            <polygon points="0,0 20,0 0,24" fill="#DA477E" />
          </svg>
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

export function CtaBand({ title, text, cta, href }: { title: string; text: string; cta: string; href: string }) {
  return (
    <section className="bg-rose-deep text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 py-16 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-[2rem] sm:text-4xl">{title}</h2>
          <p className="mt-3 text-lg text-white/90">{text}</p>
        </div>
        <Button href={href} variant="light" className="w-full shrink-0 sm:w-auto">
          {cta}
        </Button>
      </div>
    </section>
  );
}
