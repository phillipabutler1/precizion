"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";

/**
 * Booking bar pinned to the bottom of the screen on phones.
 * Slides up once the visitor has scrolled past the first screen, so the hero stays uncluttered.
 */
export function MobileCtaBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-ink/10 bg-white/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md transition-transform duration-300 ease-out sm:hidden ${
        show ? "translate-y-0" : "pointer-events-none translate-y-full"
      }`}
      aria-hidden={!show}
    >
      <div className="grid grid-cols-[1fr_auto] gap-2">
        <Link
          href={site.links.freeClass}
          tabIndex={show ? 0 : -1}
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-rose-deep px-5 text-base font-bold text-white transition-transform duration-150 active:scale-[0.97]"
        >
          Book your free class
        </Link>
        <Link
          href={site.links.reset}
          tabIndex={show ? 0 : -1}
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-blush px-5 text-base font-bold text-rose-deep transition-transform duration-150 active:scale-[0.97]"
        >
          Free Reset
        </Link>
      </div>
    </div>
  );
}
