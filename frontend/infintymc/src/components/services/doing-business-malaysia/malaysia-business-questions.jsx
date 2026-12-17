import { ArrowRight, Phone } from "lucide-react";
import { SectionHeading } from "../../ui/section-heading";
import { malaysiaBusinessEnquiryHref } from "../../../lib/doing-business-malaysia";
export function MalaysiaBusinessQuestions() {
  return (
    <section
      aria-labelledby="malaysia-business-questions-heading"
      className="mx-auto grid max-w-360 gap-10 px-6 py-16 sm:px-12 sm:py-24 lg:grid-cols-[1fr_1.2fr] lg:gap-20"
    >
      <div>
        <SectionHeading
          id="malaysia-business-questions-heading"
          eyebrow="LET'S TAKE THE NEXT STEP"
          title="Tell us about your plans for Malaysia."
          description="Share your proposed activities, location and timeframe. Our International Services team can discuss the appropriate next steps."
        />
        <a
          href={malaysiaBusinessEnquiryHref}
          className="mt-8 inline-flex items-center justify-center gap-5 rounded-[5px] border border-gold bg-[linear-gradient(#ac1513,#8d0c0b)] px-6 py-3.5 text-sm font-semibold text-white hover:bg-none hover:bg-[#7c0a09]"
        >
          Enquire about doing business in Malaysia{" "}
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
          Prepare your next step.
        </p>
        <p className="mt-4">
          Tell us about the business you want to establish, your resources and
          the location you have in mind. We can discuss the preparation and
          professional assistance relevant to your plans.
        </p>
      </div>
    </section>
  );
}
