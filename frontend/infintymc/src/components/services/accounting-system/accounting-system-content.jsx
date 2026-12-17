import { ArrowRight, ArrowUpRight, Phone } from "lucide-react";
import {
  accountingSystemBenefits,
  accountingSystemEnquiryHref,
  accountingSystemFeatures,
  accountingSystemOriginalProductHref,
  accountingSystemProductHref,
} from "../../../lib/accounting-system";
export function AccountingSystemContent() {
  return (
    <div className="mx-auto max-w-360 px-6 py-12 sm:px-12 sm:py-20">
      <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-gold-dark">
        ACCOUNTS &amp; TAXATION
      </p>
      <h1 className="font-[Georgia,serif] text-3xl leading-tight sm:text-4xl">
        Set an Accounting System
      </h1>
      <p className="mt-4 text-base leading-8 text-[#78685c]">
        Keep your company&apos;s financial information within reach.
      </p>

      <div className="mt-10 max-w-260 space-y-6 text-base leading-8 text-[#78685c]">
        <p>
          Bills, vouchers, bank-in slips and statements accumulate as financial
          data and business transactions change. Accurate records are essential.
          Computerising routine transactions can help improve office efficiency
          and support employee productivity.
        </p>
        <p>
          The original guide introduces the{" "}
          <strong className="font-semibold text-[#38251b]">
            UBS Accounting System
          </strong>{" "}
          for systematic daily operations and preparation of invoices, debit
          notes, credit notes, receipts, cash bills, delivery orders, payment
          vouchers, bank reconciliation statements and quotations.
        </p>
        <p>
          It describes an integrated accounting system intended to streamline
          business processes, including more complex accounting needs. Its
          listed features are set out below.
        </p>
      </div>

      <section
        aria-labelledby="accounting-system-features-heading"
        className="mt-8 max-w-260"
      >
        <h2
          id="accounting-system-features-heading"
          className="font-[Georgia,serif] text-2xl sm:text-3xl"
        >
          Features &amp; benefits
        </h2>
        <p className="mt-4 text-sm leading-7 text-[#78685c]">
          This is the original feature list. Confirm the current product
          edition, licensing, supported formats and configuration before
          choosing a system.
        </p>
        <ul className="mt-5 list-disc space-y-3 pl-5 text-base leading-8 text-[#78685c] marker:text-gold-dark">
          {accountingSystemFeatures.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </section>

      <div className="mt-8 max-w-260 space-y-6 text-base leading-8 text-[#78685c]">
        <p>
          Producing documents in the office can reduce reliance on outside
          printing. Timely statements to debtors can support collection and
          cash-flow management, while a consistent accounting routine helps keep
          records on schedule. Accurate output still depends on complete entries
          and regular review.
        </p>
        <div>
          <p>Explore the detailed UBS accounting software features:</p>
          <a
            href={accountingSystemProductHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-3 font-semibold text-[#980e0d] underline underline-offset-4"
          >
            UBS Accounting Software{" "}
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
          <p className="mt-2 text-xs leading-6">
            The source links to an older product page.{" "}
            <a
              href={accountingSystemOriginalProductHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#980e0d] underline underline-offset-4"
            >
              View the original product link
            </a>
            .
          </p>
        </div>
        <p>
          If you or your office team can manage the accounting work, an in-house
          system offers the following advantages:
        </p>
        <ol
          aria-label="In-house accounting system advantages"
          className="list-decimal space-y-3 pl-5 marker:font-semibold marker:text-gold-dark"
        >
          {accountingSystemBenefits.map((benefit) => (
            <li key={benefit}>{benefit}</li>
          ))}
        </ol>
      </div>

      <section
        aria-labelledby="accounting-system-enquiry-heading"
        className="mt-10 max-w-260 border-t border-gold-border pt-8 sm:mt-12"
      >
        <h2
          id="accounting-system-enquiry-heading"
          className="font-[Georgia,serif] text-2xl leading-snug sm:text-3xl"
        >
          We welcome you to our Accounts &amp; Taxation division.
        </h2>
        <p className="mt-4 text-sm leading-7 text-[#78685c]">
          Discuss a system and training arrangements that support effective
          management and business growth.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-5">
          <a
            href={accountingSystemEnquiryHref}
            className="inline-flex items-center justify-center gap-5 rounded-[5px] border border-gold bg-[linear-gradient(#ac1513,#8d0c0b)] px-6 py-3.5 text-sm font-semibold text-white hover:bg-none hover:bg-[#7c0a09]"
          >
            Enquire about an accounting system{" "}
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
