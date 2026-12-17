import { ArrowRight, Phone } from "lucide-react";
import {
  accountingAdvantages,
  accountingIntervals,
  accountingResources,
  accountsEnquiryHref,
} from "../../../lib/accounts-updates";
export function AccountsContent() {
  return (
    <div className="mx-auto max-w-360 px-6 py-12 sm:px-12 sm:py-20">
      <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-gold-dark">
        ACCOUNTS &amp; TAXATION
      </p>
      <h1 className="font-[Georgia,serif] text-3xl leading-tight sm:text-4xl">
        Update Your Accounts
      </h1>
      <p className="mt-4 text-base leading-8 text-[#78685c]">
        Improve the effectiveness of your business operations.
      </p>

      <div className="mt-10 max-w-260 space-y-6 text-base leading-8 text-[#78685c]">
        <p>
          Is your business making a profit or a loss? Which overheads cost the
          most, and which debtors are overdue? Up-to-date accounts help you
          answer these questions, monitor cash flow and prepare the information
          needed for timely tax returns.
        </p>
        <p>
          Current financial records also support discussions with a bank about
          financing for business growth. We help prepare full sets of accounts,
          including outstanding periods, subject to the records available and
          the agreed scope. We compare financial performance with previous years
          and discuss possible improvements to future operations.
        </p>
        <p>
          The original guide distinguishes annual accounts for sole
          proprietorships and partnerships, prepared for tax purposes, from the
          reporting and audit obligations of private limited companies
          (Sendirian Berhad).
        </p>
        <p>
          Its Companies Act 1965 summary refers to recording transactions within
          30 days, yearly audited accounts, and financial statements lodged with
          the annual return after an annual general meeting. These are the older
          references used in the source; the current requirements differ.
        </p>
      </div>

      <aside
        aria-labelledby="accounts-current-note"
        className="mt-8 max-w-260 border-l-3 border-gold bg-gold-soft px-5 py-4 text-sm leading-7 text-[#78685c]"
      >
        <h2 id="accounts-current-note" className="font-semibold text-[#38251b]">
          Current record-keeping and filing requirements
        </h2>
        <p className="mt-2">
          Section 245 of the Companies Act 2016 requires company accounting
          entries within 60 days of completion of the relevant transactions.
          Private companies may qualify for audit exemption where the applicable
          criteria are met. Annual returns and financial statements have
          separate filing requirements; confirm the timetable and obligations
          for your company with current SSM guidance.
        </p>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 font-semibold text-[#980e0d]">
          <a
            href={accountingResources.companiesAct}
            className="underline underline-offset-4"
          >
            Companies Act 2016 and audit exemption guidance
          </a>
          <a
            href={accountingResources.annualSubmissions}
            className="underline underline-offset-4"
          >
            SSM annual submission guidance
          </a>
        </div>
      </aside>

      <div className="mt-8 max-w-260 text-base leading-8 text-[#78685c]">
        <p>
          Our accounting services can be arranged at an interval suited to your
          business:{" "}
          <span className="font-medium text-[#38251b]">
            {accountingIntervals
              .map((interval) => interval.toLowerCase())
              .join(", ")}
          </span>
          . Agree the reporting schedule alongside your ongoing record-keeping
          and filing obligations.
        </p>
      </div>

      <section
        aria-labelledby="accounts-outsourcing-heading"
        className="mt-8 max-w-260"
      >
        <h2
          id="accounts-outsourcing-heading"
          className="font-[Georgia,serif] text-2xl sm:text-3xl"
        >
          Advantages of outsourcing your accounting
        </h2>
        <ol className="mt-5 list-decimal space-y-3 pl-5 text-base leading-8 text-[#78685c] marker:font-semibold marker:text-gold-dark">
          {accountingAdvantages.map((advantage) => (
            <li key={advantage}>{advantage}</li>
          ))}
        </ol>
      </section>

      <section
        aria-labelledby="accounts-enquiry-heading"
        className="mt-10 max-w-260 border-t border-gold-border pt-8 sm:mt-12"
      >
        <h2
          id="accounts-enquiry-heading"
          className="font-[Georgia,serif] text-2xl leading-snug sm:text-3xl"
        >
          We welcome you to our Accounts &amp; Taxation division.
        </h2>
        <p className="mt-4 text-sm leading-7 text-[#78685c]">
          Discuss your outstanding accounts and the reporting support you need
          for effective management and growth.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-5">
          <a
            href={accountsEnquiryHref}
            className="inline-flex items-center justify-center gap-5 rounded-[5px] border border-gold bg-[linear-gradient(#ac1513,#8d0c0b)] px-6 py-3.5 text-sm font-semibold text-white hover:bg-none hover:bg-[#7c0a09]"
          >
            Enquire about accounting support{" "}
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
