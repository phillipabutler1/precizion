import type { Metadata } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { MobileCtaBar } from "@/components/mobile-cta-bar";
import { site } from "@/lib/site";
import "./globals.css";

// Quicksand echoes the rounded letterforms of the Precizion wordmark.
// Self-hosted (Open Font License), so no requests go to Google from visitors' browsers.
const quicksand = localFont({
  variable: "--font-quicksand",
  src: "../fonts/quicksand-latin-wght-normal.woff2",
  weight: "300 700",
});

const nunitoSans = localFont({
  variable: "--font-nunito-sans",
  src: [
    { path: "../fonts/nunito-sans-latin-wght-normal.woff2", style: "normal" },
    { path: "../fonts/nunito-sans-latin-wght-italic.woff2", style: "italic" },
  ],
  weight: "200 1000",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Pilates & Yoga with a Physiotherapist | Precizion, Lincoln & Online",
    template: "%s | Precizion Pilates & Yoga",
  },
  description: site.description,
  openGraph: {
    title: "Precizion Pilates & Yoga with Phillipa Butler",
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: "en_GB",
    type: "website",
    images: [{ url: "/images/phillipa-seated-smile.jpg", width: 1600, height: 1067 }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${quicksand.variable} ${nunitoSans.variable} antialiased`}>
      <body className="flex min-h-screen flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:font-bold">
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <div className="h-[84px] bg-rose-deep sm:hidden" aria-hidden="true" />
        <MobileCtaBar />
      </body>
    </html>
  );
}
