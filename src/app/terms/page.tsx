import type { Metadata } from "next";
import { LegalPage } from "@/components/legal";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms and conditions", robots: { index: false } };

// TODO: these are the key points from the current terms (Sept 2025). Paste the full legal text
// from precizion.co.uk/terms-conditions/ below, or have Phillipa confirm this version replaces it.
export default function TermsPage() {
  const { company, contact } = site;
  return (
    <LegalPage title="Terms and conditions" updated="September 2025">
      <p>
        These terms apply when you book a class, consultation, membership, video library subscription or
        retreat with {company.name}, registered in England and Wales, company number {company.number},
        registered office {company.office}.
      </p>

      <h2>Your health</h2>
      <ul>
        <li>Exercise can be strenuous. Please check with your doctor before starting if you have any concerns about your health.</li>
        <li>Tell us about any health conditions, injuries or changes, so we can adapt exercises for you.</li>
        <li>Classes and videos are general exercise guidance. For advice about your own condition, book a consultation.</li>
      </ul>

      <h2>Memberships</h2>
      <ul>
        <li>Monthly memberships are paid by direct debit.</li>
        <li>To cancel, email us with 30 days&apos; notice.</li>
        <li>Video library subscriptions renew automatically until you cancel. We&apos;ll give at least 30 days&apos; notice of any price change.</li>
      </ul>

      <h2>Appointments</h2>
      <ul>
        <li>Cancel more than 48 hours before: no charge.</li>
        <li>Cancel 24 to 48 hours before: 50% of the fee.</li>
        <li>Cancel less than 24 hours before: the full fee.</li>
        <li>If we have to cancel a session, you&apos;ll get a refund for it.</li>
      </ul>

      <h2>Retreats</h2>
      <ul>
        <li>Retreat payments must be made in full 12 weeks before the start date.</li>
        <li>Day and weekend retreats: cancel more than 28 days before for no charge, 14 to 28 days before for 50%, and within 14 days the full fee is charged.</li>
        <li>Each residential retreat has its own terms, which we send when you book.</li>
      </ul>

      <h2>Video library and online classes</h2>
      <ul>
        <li>Your access is personal. Please don&apos;t share your login, or download, record or share videos.</li>
        <li>Monthly fees aren&apos;t refundable once a billing period has started.</li>
        <li>Under consumer law you can cancel within 14 days of buying, but this right ends once you start watching.</li>
      </ul>

      <h2>Our liability</h2>
      <p>
        Nothing in these terms limits our liability for death or personal injury caused by our negligence,
        or for fraud. Otherwise, our liability is limited to the amount you paid us.
      </p>

      <h2>The law</h2>
      <p>
        These terms are governed by the law of England and Wales. Questions? Email{" "}
        <a href={`mailto:${contact.email}`} className="underline">
          {contact.email}
        </a>
        .
      </p>
    </LegalPage>
  );
}
