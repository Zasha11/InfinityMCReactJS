import { Link } from "../../ui/link";
import { ArrowRight, Phone } from "lucide-react";
import {
  logoDesignEnquiryHref,
  logoDesignGuidelines,
  logoDesignResources,
} from "../../../lib/logo-design";
export function LogoDesignContent() {
  return (
    <div className="mx-auto max-w-360 px-6 py-12 sm:px-12 sm:py-20">
      <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-gold-dark">
        INTELLECTUAL PROPERTY
      </p>
      <h1 className="font-[Georgia,serif] text-3xl leading-tight sm:text-4xl">
        Design Your Logo
      </h1>
      <p className="mt-4 text-base leading-8 text-[#78685c]">
        Build a recognisable identity for your business.
      </p>
      <p className="mt-10 max-w-260 text-base leading-8 text-[#78685c]">
        A logo supports recognition and branding. Consider its practical use and
        reproduction costs alongside appearance.
      </p>

      <div className="mt-8 max-w-260">
        {logoDesignGuidelines.map(({ id, title, description }, index) => (
          <section
            key={id}
            id={`logo-${id}`}
            aria-labelledby={`logo-${id}-heading`}
            className="border-b border-[#e9e0d5] py-8 first:pt-0 sm:py-10"
          >
            <p className="mb-3 text-xs font-semibold tracking-widest text-gold-dark">
              {String(index + 1).padStart(2, "0")}
            </p>
            <h2
              id={`logo-${id}-heading`}
              className="font-[Georgia,serif] text-2xl leading-snug sm:text-3xl"
            >
              {title}
            </h2>
            <p className="mt-4 text-base leading-8 text-[#78685c]">
              {description}
            </p>
          </section>
        ))}

        <p className="mt-6 text-xs leading-6 text-[#78685c]">
          Source: SME &amp; Entrepreneurship Magazine, July 2009, Insight
          column: Branding, p. 63.
        </p>

        <aside
          aria-labelledby="logo-current-note"
          className="mt-8 border-l-3 border-gold bg-gold-soft px-5 py-4 text-sm leading-7 text-[#78685c]"
        >
          <h2 id="logo-current-note" className="font-semibold text-[#38251b]">
            Applying the guidance today
          </h2>
          <p className="mt-2">
            The palette and typography limits are design suggestions from the
            2009 article. Assess them against your actual applications. Vector
            paths scale cleanly, but embedded raster images still have
            resolution limits.
          </p>
          <p className="mt-3">
            Trademark registration and copyright are separate. Eligible original
            artwork can receive copyright protection automatically; the Walking
            Fingers example should not be read as a rule that unregistered
            artwork has no copyright.
          </p>
          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 font-semibold text-[#980e0d]">
            <Link
              href="/services/intellectual-property/trademark"
              className="underline underline-offset-4"
            >
              Trademark registration
            </Link>
            <a
              href={logoDesignResources.copyright}
              className="underline underline-offset-4"
            >
              MyIPO copyright guidance
            </a>
          </div>
        </aside>

        <section
          aria-labelledby="logo-enquiry-heading"
          className="mt-10 border-t border-gold-border pt-8 sm:mt-12"
        >
          <h2
            id="logo-enquiry-heading"
            className="font-[Georgia,serif] text-2xl leading-snug sm:text-3xl"
          >
            Discuss your logo with our team.
          </h2>
          <p className="mt-4 text-sm leading-7 text-[#78685c]">
            Share your business name, intended audience and the places where you
            plan to use the identity.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-5">
            <a
              href={logoDesignEnquiryHref}
              className="inline-flex items-center justify-center gap-5 rounded-[5px] border border-gold bg-[linear-gradient(#ac1513,#8d0c0b)] px-6 py-3.5 text-sm font-semibold text-white hover:bg-none hover:bg-[#7c0a09]"
            >
              Enquire about logo design{" "}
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
    </div>
  );
}
