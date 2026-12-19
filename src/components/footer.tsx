import Image from "next/image";
import Link from "next/link";
import { nav, site } from "@/lib/site";

// Cached at build time; the year updates on the next deploy.
async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await currentYear();

  return (
    <footer className="bg-rose-deep text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="inline-block rounded-xl bg-white px-4 py-3">
            <Image
              src="/images/precizion-logo.png"
              alt="Precizion, move with Phillipa Butler"
              width={944}
              height={229}
              className="h-9 w-auto"
            />
          </div>
          <p className="mt-5 max-w-sm text-base">
            Pilates and yoga with a chartered physiotherapist, online and in {site.contact.area}.
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-lg text-white">Explore</h2>
          <ul className="mt-4 space-y-2 text-base">
            {nav.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="underline-offset-4 hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-lg text-white">Get in touch</h2>
          <ul className="mt-4 space-y-2 text-base">
            <li>
              <a href={`mailto:${site.contact.email}`} className="underline-offset-4 hover:underline">
                {site.contact.email}
              </a>
            </li>
            <li>
              <a href={`https://wa.me/${site.contact.whatsapp}`} className="underline-offset-4 hover:underline">
                WhatsApp
              </a>
            </li>
            <li>
              <a href={site.social.facebook} className="underline-offset-4 hover:underline">
                Facebook
              </a>
            </li>
            <li>
              <a href={site.social.instagram} className="underline-offset-4 hover:underline">
                Instagram
              </a>
            </li>
            <li>
              <a href={site.social.youtube} className="underline-offset-4 hover:underline">
                YouTube
              </a>
            </li>
            <li>
              <a href={site.social.linkedin} className="underline-offset-4 hover:underline">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={site.links.podcast} className="underline-offset-4 hover:underline">
                Moving Through Menopause podcast
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/25">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-6 text-sm sm:px-8">
          <p>
            © {year} {site.company.name}. Registered in England and Wales, company number{" "}
            {site.company.number}.
          </p>
          <ul className="flex gap-6">
            <li>
              <Link href={site.links.privacy} className="underline-offset-4 hover:underline">
                Privacy policy
              </Link>
            </li>
            <li>
              <Link href={site.links.terms} className="underline-offset-4 hover:underline">
                Terms
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
