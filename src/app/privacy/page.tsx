import type { Metadata } from "next";
import { LegalPage } from "@/components/legal";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy policy", robots: { index: false } };

// TODO: DRAFT. Phillipa to review, and ideally have checked by someone qualified, before launch.
// TODO: add ICO registration number, and confirm payment provider and how long records are kept.
export default function PrivacyPage() {
  const { company, contact } = site;
  return (
    <LegalPage title="Privacy policy" updated="December 2026">
      <p>
        This policy explains how {company.name} (&quot;we&quot;) collects and uses your personal information
        when you use this website, join a class, book a consultation or sign up for our emails.
      </p>

      <h2>Who we are</h2>
      <p>
        {company.name} is registered in England and Wales, company number {company.number}, at{" "}
        {company.office}. We are the data controller for your information. Contact us at{" "}
        <a href={`mailto:${contact.email}`} className="underline">
          {contact.email}
        </a>
        .
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>Your name, email address and phone number when you sign up, book or contact us.</li>
        <li>Booking and membership details, and a record of payments. Card details are handled by our payment provider and never stored by us.</li>
        <li>Health information you give us on the registration form or during a consultation, so we can keep you safe and adapt exercises for you.</li>
        <li>Basic technical information, such as your browser type, to keep the website working.</li>
      </ul>

      <h2>How we use it</h2>
      <ul>
        <li>To run your classes, consultations, memberships and retreat bookings.</li>
        <li>To keep you safe while you exercise, using any health information you share.</li>
        <li>To send you the 5-Day Reset and occasional emails about movement and our services, if you sign up. You can unsubscribe from any email.</li>
        <li>To meet our legal and professional duties, such as keeping clinical records.</li>
      </ul>
      <p>
        We use your health information only with your explicit consent or to provide care as a registered
        health professional.
      </p>

      <h2>Who we share it with</h2>
      <p>We never sell your information. We use trusted services to run the business:</p>
      <ul>
        <li>GoHighLevel, for bookings, forms, emails and our membership area.</li>
        <li>Zoom, for live online classes.</li>
        <li>Our payment provider, to take payments securely.</li>
        <li>Vercel, which hosts this website.</li>
      </ul>
      <p>
        Some of these companies store data outside the UK. Where they do, they use safeguards approved under
        UK data protection law.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep your information only as long as we need it. Clinical records are kept for the period our
        professional body requires. Email sign-up details are kept until you unsubscribe.
      </p>

      <h2>Cookies</h2>
      <p>
        This website uses only the cookies it needs to work. Our sign-up forms may set their own cookies,
        and we ask your permission before any non-essential cookies are used.
      </p>

      <h2>Your rights</h2>
      <p>
        You can ask to see, correct or delete your information, or withdraw your consent, at any time by
        emailing{" "}
        <a href={`mailto:${contact.email}`} className="underline">
          {contact.email}
        </a>
        . If you&apos;re unhappy with how we&apos;ve handled your information, you can complain to the
        Information Commissioner&apos;s Office at{" "}
        <a href="https://ico.org.uk" className="underline">
          ico.org.uk
        </a>
        .
      </p>
    </LegalPage>
  );
}
