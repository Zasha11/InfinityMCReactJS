import { ArrowRight, Phone } from "lucide-react";
import {
  smeGrantAreas,
  smeGrantEnquiryHref,
  smeGrantResources,
  smeSoftLoans,
} from "../../../lib/sme-grants";
export function SmeGrantsContent() {
  return (
    <div className="mx-auto max-w-360 px-6 py-12 sm:px-12 sm:py-20">
      <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-gold-dark">
        LOAN &amp; LICENSING
      </p>
      <h1 className="font-[Georgia,serif] text-3xl leading-tight sm:text-4xl">
        Get an SME Grant
      </h1>
      <p className="mt-4 text-base leading-8 text-[#78685c]">
        Government assistance for corporate growth.
      </p>

      <div className="mt-10 max-w-260 text-base leading-8 text-[#78685c]">
        <p>
          The original guide describes grants and incentives intended to support
          the growth of small and medium enterprises (SMEs) and small and medium
          industries (SMIs), subject to eligibility. The lists below retain the
          assistance areas and schemes from that guide; confirm current
          availability and conditions with the administering agency.
        </p>

        <section aria-labelledby="sme-grant-list-heading" className="mt-8">
          <h2
            id="sme-grant-list-heading"
            className="font-[Georgia,serif] text-2xl text-[#38251b] sm:text-3xl"
          >
            Grants
          </h2>
          <ul className="mt-5 list-disc space-y-2 pl-5 marker:text-gold-dark">
            {smeGrantAreas.map((area) => (
              <li key={area}>{area}</li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="sme-soft-loan-heading" className="mt-10">
          <h2
            id="sme-soft-loan-heading"
            className="font-[Georgia,serif] text-2xl text-[#38251b] sm:text-3xl"
          >
            Soft loans
          </h2>
          <ul className="mt-5 list-disc space-y-2 pl-5 marker:text-gold-dark">
            {smeSoftLoans.map((scheme) => (
              <li key={scheme}>{scheme}</li>
            ))}
          </ul>
        </section>

        <p className="mt-8">
          We assist interested businesses with grant and soft-loan applications,
          subject to the relevant programme requirements. Our scope also
          includes manufacturing project setup and applications relating to Sama
          Jaya Free Industrial Zone. The original page refers to this work with
          the Ministry of Industrial Development Sarawak (MID); confirm the
          current process with the responsible Sarawak authority.
        </p>
      </div>

      <aside
        aria-labelledby="sme-grant-historical-notice"
        className="mt-8 max-w-260 border-l-3 border-gold bg-gold-soft px-5 py-4 text-sm leading-7 text-[#78685c]"
      >
        <h2
          id="sme-grant-historical-notice"
          className="font-semibold text-[#38251b]"
        >
          Historical notice: December 2009
        </h2>
        <p className="mt-2">
          The original page states that SME Corp. Malaysia discontinued the
          grant schemes then in place from December 2009, pending the
          introduction of new SME assistance schemes. This is a dated notice
          about those earlier schemes, not a statement about current programme
          availability.
        </p>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 font-semibold text-[#980e0d]">
          <a
            href={smeGrantResources.programmes}
            className="underline underline-offset-4"
          >
            Current SME Corp. programme information
          </a>
          <a
            href={smeGrantResources.mintred}
            className="underline underline-offset-4"
          >
            MINTRED Sarawak
          </a>
        </div>
      </aside>

      <section
        aria-labelledby="sme-grant-enquiry-heading"
        className="mt-10 max-w-260 border-t border-gold-border pt-8 sm:mt-12"
      >
        <h2
          id="sme-grant-enquiry-heading"
          className="font-[Georgia,serif] text-2xl leading-snug sm:text-3xl"
        >
          We welcome you to our Loan &amp; Licensing division.
        </h2>
        <p className="mt-4 text-sm leading-7 text-[#78685c]">
          Tell us about your project and the support you are seeking as you plan
          for business growth.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-5">
          <a
            href={smeGrantEnquiryHref}
            className="inline-flex items-center justify-center gap-5 rounded-[5px] border border-gold bg-[linear-gradient(#ac1513,#8d0c0b)] px-6 py-3.5 text-sm font-semibold text-white hover:bg-none hover:bg-[#7c0a09]"
          >
            Enquire about grants and soft loans{" "}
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
