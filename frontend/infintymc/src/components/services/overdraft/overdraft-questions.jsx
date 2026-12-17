import { ArrowRight, ChevronDown, Phone } from "lucide-react";
import { SectionHeading } from "../../ui/section-heading";
import {
  overdraftEnquiryHref,
  overdraftQuestions,
} from "../../../lib/overdraft";
export function OverdraftQuestions() {
  return (
    <section
      aria-labelledby="overdraft-questions-heading"
      className="mx-auto grid max-w-360 gap-10 px-6 py-16 sm:px-12 sm:py-24 lg:grid-cols-[1fr_1.2fr] lg:gap-20"
    >
      <div>
        <SectionHeading
          id="overdraft-questions-heading"
          eyebrow="LET'S TAKE THE NEXT STEP"
          title="Start with your cash flow needs."
          description="Tell our Loan & Licensing team about your business, expected funding gap and timing. We can discuss the preparation support you need."
        />
        <a
          href={overdraftEnquiryHref}
          className="mt-8 inline-flex items-center justify-center gap-5 rounded-[5px] border border-gold bg-[linear-gradient(#ac1513,#8d0c0b)] px-6 py-3.5 text-sm font-semibold text-white hover:bg-none hover:bg-[#7c0a09]"
        >
          Enquire about overdraft support{" "}
          <ArrowRight size={18} aria-hidden="true" />
        </a>
        <a
          href="tel:+6082265936"
          className="mt-5 flex w-fit items-center gap-3 text-sm font-semibold text-[#980e0d] hover:underline hover:underline-offset-4"
        >
          <Phone size={16} aria-hidden="true" />
          +60 82-265 936
        </a>
      </div>
      <div className="border-t border-[#e9e0d5]">
        {overdraftQuestions.map(({ question, answer }) => (
          <details
            key={question}
            className="group border-b border-[#e9e0d5] py-6"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-base font-semibold [&::-webkit-details-marker]:hidden">
              {question}
              <ChevronDown
                size={18}
                className="shrink-0 text-gold-dark group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <p className="mt-4 text-sm leading-7 text-[#78685c]">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
