import { ArrowRight, Phone } from "lucide-react";
import {
  businessLicenceEnquiryHref,
  businessLicenceParagraphs,
  businessLicenceResources,
} from "../../../lib/business-licences";
export function BusinessLicencesContent() {
  return (
    <div className="mx-auto max-w-360 px-6 py-12 sm:px-12 sm:py-20">
      <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-gold-dark">
        LOAN &amp; LICENSING
      </p>
      <h1 className="font-[Georgia,serif] text-3xl leading-tight sm:text-4xl">
        Business Licenses
      </h1>
      <p className="mt-4 text-base leading-8 text-[#78685c]">
        Help your operations meet the relevant licensing requirements.
      </p>

      <div className="mt-10 max-w-260 space-y-6 text-base leading-8 text-[#78685c]">
        {businessLicenceParagraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <aside
        aria-labelledby="business-licence-current-note"
        className="mt-8 max-w-260 border-l-3 border-gold bg-gold-soft px-5 py-4 text-sm leading-7 text-[#78685c]"
      >
        <h2
          id="business-licence-current-note"
          className="font-semibold text-[#38251b]"
        >
          About the legal references
        </h2>
        <p className="mt-2">
          The older legislation and Service Tax Licence terminology above follow
          the original guide. Confirm current trading and council requirements
          with the relevant authority. Service tax registration is a separate
          tax matter; check current Customs guidance for taxable services,
          thresholds and registration requirements.
        </p>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 font-semibold text-[#980e0d]">
          <a
            href={businessLicenceResources.serviceTax}
            className="underline underline-offset-4"
          >
            Current Customs service tax guidance
          </a>
        </div>
      </aside>

      <section
        aria-labelledby="business-licence-enquiry-heading"
        className="mt-10 max-w-260 border-t border-gold-border pt-8 sm:mt-12"
      >
        <h2
          id="business-licence-enquiry-heading"
          className="font-[Georgia,serif] text-2xl leading-snug sm:text-3xl"
        >
          We welcome you to our Loan &amp; Licensing division.
        </h2>
        <p className="mt-4 text-sm leading-7 text-[#78685c]">
          Speak with us about application assistance as you prepare for your
          business to grow.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-5">
          <a
            href={businessLicenceEnquiryHref}
            className="inline-flex items-center justify-center gap-5 rounded-[5px] border border-gold bg-[linear-gradient(#ac1513,#8d0c0b)] px-6 py-3.5 text-sm font-semibold text-white hover:bg-none hover:bg-[#7c0a09]"
          >
            Enquire about business licensing{" "}
            <ArrowRight size={18} aria-hidden="true" />
          </a>
          <a
            href="tel:+6082265936"
            className="inline-flex items-center gap-3 text-sm font-semibold text-[#980e0d] hover:underline hover:underline-offset-4"
          >
            <Phone size={16} aria-hidden="true" />
            +60 82-265 936
          </a>
        </div>
      </section>
    </div>
  );
}
