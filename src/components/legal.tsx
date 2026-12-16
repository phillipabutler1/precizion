import type { ReactNode } from "react";

/** Plain reading layout for legal pages. */
export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <article className="mx-auto max-w-3xl px-5 py-12 sm:px-8 md:py-20">
      <h1 className="text-[2.5rem] leading-[1.05] sm:text-5xl">{title}</h1>
      <p className="mt-3 text-base text-ink-soft">Last updated {updated}</p>
      <div className="mt-10 space-y-4 text-base [&_h2]:pt-6 [&_h2]:text-2xl [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_ul]:space-y-2">
        {children}
      </div>
    </article>
  );
}
