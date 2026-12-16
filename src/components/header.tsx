"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/button";
import { nav, site } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);

  // Lock page scroll and let Escape close the menu while it is open
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-3 sm:px-8">
        <Link href="/" aria-label="Precizion home" className="shrink-0">
          <Image
            src="/images/precizion-logo.png"
            alt="Precizion, move with Phillipa Butler"
            width={944}
            height={229}
            className="h-9 w-auto sm:h-11"
            loading="eager"
          />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7 text-base font-semibold">
            {nav.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="hover:text-rose-deep">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <Button href={site.links.freeClass} className="min-h-11 px-5 py-2">
              Book your free class
            </Button>
          </div>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-blush lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Full-screen menu on phones and tablets, sits under the header bar */}
      {open && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full h-[calc(100dvh-100%)] overflow-y-auto bg-white lg:hidden"
        >
          <nav aria-label="Mobile" className="px-5 pb-10 pt-2 sm:px-8">
            <ul className="divide-y divide-ink/10">
              {nav.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between py-5 font-display text-3xl font-bold hover:text-rose-deep"
                  >
                    {item.label}
                    <svg viewBox="0 0 20 24" className="h-5 w-4 text-pink" aria-hidden="true">
                      <polygon points="0,0 20,0 0,24" fill="currentColor" />
                    </svg>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 grid gap-3">
              <Button href={site.links.freeClass} onClick={() => setOpen(false)}>
                Book your free class
              </Button>
              <Button href={site.links.reset} variant="secondary" onClick={() => setOpen(false)}>
                Start the free 5-Day Reset
              </Button>
            </div>
            <p className="mt-8 text-base text-ink-soft">
              <a href={`mailto:${site.contact.email}`} className="underline underline-offset-4">
                {site.contact.email}
              </a>
            </p>
          </nav>
        </div>
      )}
    </header>
  );
}
