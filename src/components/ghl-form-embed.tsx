import Script from "next/script";
import { site } from "@/lib/site";

/**
 * GoHighLevel inline form embed.
 * In GHL: Sites > Forms > (form) > Integrate > Embed Code > Inline > Copy embed code.
 * The form ID is the last part of the iframe src: .../widget/form/<FORM_ID>
 * Until an ID is set in src/lib/site.ts, a placeholder shows instead.
 */
export function GhlFormEmbed({
  formId,
  title,
  height = 492,
}: {
  formId: string;
  title: string;
  height?: number;
}) {
  if (!formId) {
    return (
      <div
        className="flex min-h-72 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-rose/50 bg-white p-8 text-center"
        role="note"
      >
        <p className="font-display text-xl font-bold">Sign-up form goes here</p>
        <p className="mt-2 max-w-xs text-base text-ink-soft">
          Add the form ID from GoHighLevel to <code>src/lib/site.ts</code> to show the live form.
        </p>
      </div>
    );
  }

  const id = `inline-${formId}`;

  return (
    <div className="rounded-2xl bg-white p-2 sm:p-4">
      <iframe
        src={`${site.ghl.domain}/widget/form/${formId}`}
        id={id}
        title={title}
        style={{ width: "100%", height, border: "none", borderRadius: 3 }}
        data-layout="{'id':'INLINE'}"
        data-trigger-type="alwaysShow"
        data-trigger-value=""
        data-activation-type="alwaysActivated"
        data-activation-value=""
        data-deactivation-type="neverDeactivate"
        data-deactivation-value=""
        data-form-name={title}
        data-height={height}
        data-layout-iframe-id={id}
        data-form-id={formId}
        data-cookie-consent="true"
        data-cookie-consent-provider="auto"
      />
      {/* GHL's script resizes the iframe to fit the form */}
      <Script src={`${site.ghl.domain}/js/form_embed.js`} strategy="lazyOnload" />
    </div>
  );
}
