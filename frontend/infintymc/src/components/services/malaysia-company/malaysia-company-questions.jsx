import { ArrowRight, Phone } from "lucide-react";
import { SectionHeading } from "../../ui/section-heading";
import { malaysiaCompanyEnquiryHref } from "../../../lib/malaysia-company";
export function MalaysiaCompanyQuestions() {
  return (
    <section
      aria-labelledby="malaysia-company-questions-heading"
      className="mx-auto grid max-w-360 gap-10 px-6 py-16 sm:px-12 sm:py-24 lg:grid-cols-[1fr_1.2fr] lg:gap-20"
    >
      <div>
        <SectionHeading
          id="malaysia-company-questions-heading"
          eyebrow="LET'S TAKE THE NEXT STEP"
          title="Tell us about your proposed company."
          description="Share your ownership plans, business activities and intended location. Our International Services team can discuss the appropriate preparation."
        />
        <a
          href={malaysiaCompanyEnquiryHref}
          className="mt-8 inline-flex items-center justify-center gap-5 rounded-[5px] border border-gold bg-[linear-gradient(#ac1513,#8d0c0b)] px-6 py-3.5 text-sm font-semibold text-white hover:bg-none hover:bg-[#7c0a09]"
        >
          Enquire about company registration{" "}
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
      <div className="border-t border-gold-border pt-6 text-sm leading-7 text-[#78685c]">
        <p className="font-[Georgia,serif] text-2xl text-[#38251b]">
          Prepare for incorporation and operations.
        </p>
        <p className="mt-4">
          Bring the proposed ownership, directors, company name, business
          activities and location. We can discuss the registration documents,
          scope of assistance and preparations for tax and employer obligations.
        </p>
      </div>
    </section>
  );
}
