import { ArrowRight, ArrowUpRight, Phone } from "lucide-react";
import {
  governmentRegistrationEnquiryHref,
  governmentRegistrationParagraphs,
  governmentRegistrationResources,
} from "../../../lib/government-registration";
export function GovernmentRegistrationContent() {
  return (
    <div className="mx-auto max-w-360 px-6 py-12 sm:px-12 sm:py-20">
      <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-gold-dark">
        LOAN &amp; LICENSING
      </p>
      <h1 className="font-[Georgia,serif] text-3xl leading-tight sm:text-4xl">
        Government Registration
      </h1>
      <p className="mt-4 text-base leading-8 text-[#78685c]">
        Widen your company&apos;s business horizon.
      </p>

      <div className="mt-10 max-w-260 space-y-6 text-base leading-8 text-[#78685c]">
        {governmentRegistrationParagraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <section
        aria-labelledby="government-registration-enquiry-heading"
        className="mt-10 max-w-260 border-t border-gold-border pt-8 sm:mt-12"
      >
        <h2
          id="government-registration-enquiry-heading"
          className="font-[Georgia,serif] text-2xl leading-snug sm:text-3xl"
        >
          We welcome you to our Loan &amp; Licensing division.
        </h2>
        <p className="mt-4 text-sm leading-7 text-[#78685c]">
          Discuss the registrations your company needs as you prepare for its
          next stage of growth.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-5">
          <a
            href={governmentRegistrationEnquiryHref}
            className="inline-flex items-center justify-center gap-5 rounded-[5px] border border-gold bg-[linear-gradient(#ac1513,#8d0c0b)] px-6 py-3.5 text-sm font-semibold text-white hover:bg-none hover:bg-[#7c0a09]"
          >
            Enquire about government registration{" "}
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

      <nav
        aria-label="Official registration resources"
        className="mt-12 flex max-w-260 flex-wrap gap-x-8 gap-y-4 border-t border-[#e9e0d5] pt-6 text-sm font-semibold text-[#980e0d]"
      >
        {governmentRegistrationResources.map(({ title, href }) => (
          <a
            key={href}
            href={href}
            className="inline-flex items-center gap-2 underline underline-offset-4"
          >
            {title}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        ))}
      </nav>
    </div>
  );
}
