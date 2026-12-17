import { ArrowRight, Phone } from "lucide-react";
import {
  taxReturnEnquiryHref,
  taxReturnResources,
  taxReturnServices,
} from "../../../lib/tax-returns";
export function TaxReturnContent() {
  return (
    <div className="mx-auto max-w-360 px-6 py-12 sm:px-12 sm:py-20">
      <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-gold-dark">
        ACCOUNTS &amp; TAXATION
      </p>
      <h1 className="font-[Georgia,serif] text-3xl leading-tight sm:text-4xl">
        Submit Your Tax Return
      </h1>
      <p className="mt-4 text-base leading-8 text-[#78685c]">
        Tax knowledge supports informed business decisions.
      </p>

      <div className="mt-10 max-w-260 space-y-6 text-base leading-8 text-[#78685c]">
        <p>
          Under the Self Assessment System (SAS), taxpayers are responsible for
          their tax computations in accordance with the relevant tax laws,
          guidelines and regulations issued by the Inland Revenue Board
          (IRB/HASiL).
        </p>
        <p>
          We provide advisory and planning assistance to help businesses
          consider the tax implications of their activities, available tax
          benefits and lawful tax efficiency, while meeting legal and statutory
          obligations.
        </p>
        <p>
          Our tax return and planning services cover businesses and individuals
          in the following categories:
        </p>
        <ul
          aria-label="Tax return services"
          className="list-disc space-y-3 pl-5 marker:text-gold-dark"
        >
          {taxReturnServices.map(({ title, form }) => (
            <li key={title}>
              <span className="font-medium text-[#38251b]">{title}</span> —{" "}
              {form}
            </li>
          ))}
        </ul>
      </div>

      <aside
        aria-labelledby="tax-return-filing-note"
        className="mt-8 max-w-260 border-l-3 border-gold bg-gold-soft px-5 py-4 text-sm leading-7 text-[#78685c]"
      >
        <h2
          id="tax-return-filing-note"
          className="font-semibold text-[#38251b]"
        >
          Use the current form and filing requirements
        </h2>
        <p className="mt-2">
          The original company entry uses “Form C / R”; current HASiL guidance
          lists Form C for companies. Confirm the return, year of assessment,
          filing channel and deadline for your circumstances. RPGT forms are
          submitted through e-CKHT on MyTax; the appropriate form depends on the
          asset and transaction.
        </p>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 font-semibold text-[#980e0d]">
          <a
            href={taxReturnResources.myTax}
            className="underline underline-offset-4"
          >
            MyTax portal
          </a>
          <a
            href={taxReturnResources.filingProgramme}
            className="underline underline-offset-4"
          >
            HASiL return filing programmes
          </a>
          <a
            href={taxReturnResources.rpgtProgramme}
            className="underline underline-offset-4"
          >
            RPGT filing programme
          </a>
          <a
            href={taxReturnResources.eServices}
            className="underline underline-offset-4"
          >
            Current forms and e-services
          </a>
        </div>
      </aside>

      <section
        aria-labelledby="tax-return-enquiry-heading"
        className="mt-10 max-w-260 border-t border-gold-border pt-8 sm:mt-12"
      >
        <h2
          id="tax-return-enquiry-heading"
          className="font-[Georgia,serif] text-2xl leading-snug sm:text-3xl"
        >
          We welcome you to our Accounts &amp; Taxation division.
        </h2>
        <p className="mt-4 text-sm leading-7 text-[#78685c]">
          Discuss the tax return and planning assistance relevant to you or your
          business.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-5">
          <a
            href={taxReturnEnquiryHref}
            className="inline-flex items-center justify-center gap-5 rounded-[5px] border border-gold bg-[linear-gradient(#ac1513,#8d0c0b)] px-6 py-3.5 text-sm font-semibold text-white hover:bg-none hover:bg-[#7c0a09]"
          >
            Enquire about tax return assistance{" "}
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
