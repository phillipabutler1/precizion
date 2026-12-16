import { Button } from "@/components/button";
import { site } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-24 text-center sm:px-8">
      <h1 className="text-[2.5rem] sm:text-5xl">This page is on its way</h1>
      <p className="mt-4 text-lg text-ink-soft">
        We&apos;re building the new site. In the meantime, you can start the free Reset or book a class.
      </p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Button href={site.links.reset}>Start the free 5-Day Reset</Button>
        <Button href="/" variant="secondary">
          Go to the homepage
        </Button>
      </div>
    </section>
  );
}
