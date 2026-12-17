import { Link } from "../../ui/link";
import { ArrowRight, Phone } from "lucide-react";
import {
  foreignFranchisorStages,
  franchisorEnquiryHref,
  franchisorReading,
  franchisorResources,
  franchisorStages,
} from "../../../lib/franchisor-preparation";
function PreparationStages({ stages, label }) {
  return (
    <ol
      aria-label={label}
      className="mt-8 divide-y divide-[#e9e0d5] border-y border-[#e9e0d5]"
    >
      {stages.map(({ title, points }, index) => (
        <li key={title} className="py-7 sm:py-8">
          <p className="mb-3 text-xs font-semibold tracking-widest text-gold-dark">
            STAGE {index + 1}
          </p>
          <h3 className="font-[Georgia,serif] text-2xl text-[#38251b]">
            {title}
          </h3>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-8 text-[#78685c] marker:text-gold-dark">
            {points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
export function FranchisorContent() {
  return (
    <div className="mx-auto max-w-360 px-6 py-12 sm:px-12 sm:py-20">
      <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-gold-dark">
        INTELLECTUAL PROPERTY
      </p>
      <h1 className="font-[Georgia,serif] text-3xl leading-tight sm:text-4xl">
        Prepare to Be a Franchisor
      </h1>
      <p className="mt-4 text-base leading-8 text-[#78685c]">
        Prepare your business for expansion through franchising.
      </p>

      <div className="mt-10 max-w-260 space-y-6 text-base leading-8 text-[#78685c]">
        <p>
          A franchise gives an investor, the franchisee, contractual rights to
          operate using a system, method or business approach developed by the
          franchisor. Those rights normally include permission to market goods
          or services within an agreed location or territory using the
          franchisor&apos;s trademark. In return, the franchisee generally pays
          a fee, a percentage of sales, or both.
        </p>
        <p>
          Business-format franchising reproduces an established business model
          through a documented, standardised way of delivering a product or
          service. The franchisee uses the franchisor&apos;s brand and operating
          methods, while the franchisor develops the system for reproducing and
          supporting the business.
        </p>
      </div>

      <section
        aria-labelledby="franchisor-master-heading"
        className="mt-10 max-w-260 sm:mt-12"
      >
        <h2
          id="franchisor-master-heading"
          className="font-[Georgia,serif] text-3xl leading-tight"
        >
          Franchisor / Master Franchisor
        </h2>
        <p className="mt-5 text-base leading-8 text-[#78685c]">
          The original guide refers to registration with the Registrar of
          Franchises Malaysia under section 6. For a master franchisee of a
          foreign franchisor, it also describes a possible simultaneous section
          55 application. That section 55 reference is from the older guide;
          confirm the current registration route for your arrangement.
        </p>
        <p className="mt-4 text-base leading-8 text-[#78685c]">
          Our preparation approach follows these four stages:
        </p>
        <PreparationStages
          stages={franchisorStages}
          label="Franchisor and master franchisor preparation stages"
        />
      </section>

      <section
        aria-labelledby="foreign-franchisor-heading"
        className="mt-10 max-w-260 sm:mt-12"
      >
        <h2
          id="foreign-franchisor-heading"
          className="font-[Georgia,serif] text-3xl leading-tight"
        >
          Foreign Franchisor
        </h2>
        <p className="mt-5 text-base leading-8 text-[#78685c]">
          The source refers to section 54 approval for a foreign person
          intending to sell a franchise in Malaysia or to a Malaysian citizen.
          Its preparation approach is set out in three stages:
        </p>
        <PreparationStages
          stages={foreignFranchisorStages}
          label="Foreign franchisor preparation stages"
        />
      </section>

      <aside
        aria-labelledby="franchisor-legal-note"
        className="mt-8 max-w-260 border-l-3 border-gold bg-gold-soft px-5 py-4 text-sm leading-7 text-[#78685c]"
      >
        <h2 id="franchisor-legal-note" className="font-semibold text-[#38251b]">
          About the legal references
        </h2>
        <p className="mt-2">
          The original page mistakenly names the Act as 1988. The applicable
          legislation is the Franchise Act 1998, as amended, and section 55 has
          been deleted. Use the current registration checklist and appropriate
          professional advice before offering or selling a franchise.
        </p>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 font-semibold text-[#980e0d]">
          <a
            href={franchisorResources.documents}
            className="underline underline-offset-4"
          >
            MyFEX registration documents and legislation
          </a>
        </div>
      </aside>

      <section
        aria-labelledby="franchisor-enquiry-heading"
        className="mt-10 max-w-260 border-t border-gold-border pt-8 sm:mt-12"
      >
        <h2
          id="franchisor-enquiry-heading"
          className="font-[Georgia,serif] text-2xl leading-snug sm:text-3xl"
        >
          We welcome you to our Intellectual Property division.
        </h2>
        <p className="mt-4 text-sm leading-7 text-[#78685c]">
          Discuss your franchise development plans and the preparation support
          your business needs.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-5">
          <a
            href={franchisorEnquiryHref}
            className="inline-flex items-center justify-center gap-5 rounded-[5px] border border-gold bg-[linear-gradient(#ac1513,#8d0c0b)] px-6 py-3.5 text-sm font-semibold text-white hover:bg-none hover:bg-[#7c0a09]"
          >
            Enquire about becoming a franchisor{" "}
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

      <section
        aria-labelledby="franchisor-reading-heading"
        className="mt-10 max-w-260 border-t border-[#e9e0d5] pt-8 sm:mt-12"
      >
        <h2
          id="franchisor-reading-heading"
          className="font-[Georgia,serif] text-2xl sm:text-3xl"
        >
          Not sure? Explore the answers.
        </h2>
        <ul className="mt-5 divide-y divide-[#e9e0d5]">
          {franchisorReading.map(({ question, href }) => (
            <li key={href} className="py-4">
              <Link
                href={href}
                className="inline-flex items-start gap-3 text-base leading-7 font-semibold text-[#980e0d] underline underline-offset-4"
              >
                {question}
                <ArrowRight
                  size={18}
                  className="mt-1 shrink-0"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
