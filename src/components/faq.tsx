export type Faq = { q: string; a: string };

/** Native disclosure elements: work without JavaScript and with keyboards and screen readers. */
export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="divide-y divide-ink/10 border-y border-ink/10">
      {items.map((f) => (
        <details key={f.q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl font-bold [&::-webkit-details-marker]:hidden">
            {f.q}
            <span
              aria-hidden="true"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blush text-rose-deep transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="mt-3 max-w-2xl text-ink-soft">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
