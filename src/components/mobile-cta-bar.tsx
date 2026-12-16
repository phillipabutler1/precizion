import Link from "next/link";
import { site } from "@/lib/site";

/** Booking bar pinned to the bottom of the screen on phones. Hidden from tablets up. */
export function MobileCtaBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-ink/10 bg-white/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md sm:hidden">
      <div className="grid grid-cols-[1fr_auto] gap-2">
        <Link
          href={site.links.freeClass}
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-rose-deep px-5 text-base font-bold text-white"
        >
          Book your free class
        </Link>
        <Link
          href={site.links.reset}
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-blush px-5 text-base font-bold text-rose-deep"
        >
          Free Reset
        </Link>
      </div>
    </div>
  );
}
