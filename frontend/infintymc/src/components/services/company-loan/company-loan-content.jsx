import { ArrowRight, Phone } from "lucide-react";
import {
  companyLoanEnquiryHref,
  companyLoanFacilities,
} from "../../../lib/company-loan";
export function CompanyLoanContent() {
  return (
    <div className="mx-auto max-w-360 px-6 py-12 sm:px-12 sm:py-20">
      <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-gold-dark">
        LOAN &amp; LICENSING
      </p>
      <h1 className="font-[Georgia,serif] text-3xl leading-tight sm:text-4xl">
        Get a Company Loan
      </h1>
      <p className="mt-4 text-base leading-8 text-[#78685c]">
        Financial flexibility to facilitate business growth.
      </p>

      <div className="mt-10 max-w-260 space-y-6 text-base leading-8 text-[#78685c]">
        <p>
          Financial institutions are a key source of funding for small and
          medium enterprises in Malaysia. Loan, credit and trade-financing
          facilities can be considered according to your business and trade
          needs:
        </p>
        <ul className="list-disc space-y-3 pl-5 marker:text-gold-dark">
          {companyLoanFacilities.map((facility) => (
            <li key={facility}>{facility}</li>
          ))}
        </ul>
        <p>
          We assist with the loan application process, including preparation of
          statutory, financial and management documents, together with a
          structured business plan where required by the bank. Share your
          business strategy with us so we can discuss the preparation support
          and resources relevant to your plans.
        </p>
        <p className="text-sm leading-7">
          Facility availability, approval and terms depend on the lender&apos;s
          requirements and assessment.
        </p>
      </div>

      <section
        aria-labelledby="company-loan-enquiry-heading"
        className="mt-10 max-w-260 border-t border-gold-border pt-8 sm:mt-12"
      >
        <h2
          id="company-loan-enquiry-heading"
          className="font-[Georgia,serif] text-2xl leading-snug sm:text-3xl"
        >
          We welcome you to our Loan &amp; Licensing division.
        </h2>
        <p className="mt-4 text-sm leading-7 text-[#78685c]">
          Speak with us about your financing plans and the assistance you need
          for your next stage of growth.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-5">
          <a
            href={companyLoanEnquiryHref}
            className="inline-flex items-center justify-center gap-5 rounded-[5px] border border-gold bg-[linear-gradient(#ac1513,#8d0c0b)] px-6 py-3.5 text-sm font-semibold text-white hover:bg-none hover:bg-[#7c0a09]"
          >
            Enquire about loan application support{" "}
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
