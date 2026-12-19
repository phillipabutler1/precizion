"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/button";
import { nav, site } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // Soft shadow once the page scrolls under the header
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
    <header
      className={`sticky top-0 z-40 border-b bg-white/90 backdrop-blur-md transition-[box-shadow,border-color] duration-300 ${
        scrolled ? "border-transparent shadow-[0_6px_24px_-12px_rgba(59,34,48,0.25)]" : "border-ink/10"
      }`}
    >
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
            {nav.map((item) => {
              const current = pathname === item.href;
              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    aria-current={current ? "page" : undefined}
                    className={`relative py-2 transition-colors duration-200 hover:text-rose-deep after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:rounded-full after:bg-rose-deep after:transition-transform after:duration-200 after:ease-out hover:after:scale-x-100 ${
                      current ? "text-rose-deep after:scale-x-100" : "after:scale-x-0"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={site.links.signIn}
            className="hidden items-center gap-2 rounded-full px-3 py-2 font-semibold transition-colors duration-200 hover:bg-blush hover:text-rose-deep sm:inline-flex"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" strokeLinecap="round" />
            </svg>
            Sign in
          </a>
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
      <div
          id="mobile-menu"
          inert={!open}
          className={`absolute inset-x-0 top-full h-[calc(100dvh-100%)] overflow-y-auto bg-white transition-[opacity,transform] duration-300 ease-out lg:hidden ${
            open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-3 opacity-0"
          }`}
        >
          <nav aria-label="Mobile" className="px-5 pb-10 pt-2 sm:px-8">
            <ul className="divide-y divide-ink/10">
              {nav.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className={`flex items-center justify-between py-5 font-display text-3xl font-bold transition-colors duration-200 hover:text-rose-deep ${
                      pathname === item.href ? "text-rose-deep" : ""
                    }`}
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
            <a
              href={site.links.signIn}
              className="mt-6 flex items-center justify-center gap-2 rounded-full bg-blush py-3 font-bold text-rose-deep"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" strokeLinecap="round" />
              </svg>
              Member sign in
            </a>
            <p className="mt-8 text-base text-ink-soft">
              <a href={`mailto:${site.contact.email}`} className="underline underline-offset-4">
                {site.contact.email}
              </a>
            </p>
          </nav>
        </div>
    </header>
  );
}
