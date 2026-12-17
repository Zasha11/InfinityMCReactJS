import { Link } from "../../ui/link";
import { ReadingSections } from "./reading-sections";
import { ArrowRight, ChevronDown, Phone } from "lucide-react";
import {
  trademarkBenefits,
  trademarkEnquiryHref,
  trademarkFunctions,
  trademarkReading,
  trademarkResources,
} from "../../../lib/trademark-registration";
export function TrademarkContent() {
  return (
    <div className="mx-auto max-w-360 px-6 py-12 sm:px-12 sm:py-20">
      <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-gold-dark">
        INTELLECTUAL PROPERTY
      </p>
      <h1 className="font-[Georgia,serif] text-3xl leading-tight sm:text-4xl">
        Register Your Trademark
      </h1>
      <p className="mt-4 text-base leading-8 text-[#78685c]">
        Protect the identity and value of your brand.
      </p>

      <div className="mt-10 max-w-260 space-y-6 text-base leading-8 text-[#78685c]">
        <p>
          A trademark distinguishes the goods or services of one trader from
          those of another. The original guide describes words, logos, pictures,
          names, letters, numbers, packaging features and combinations of these
          as possible forms of a mark.
        </p>
        <p>
          Not every mark can be registered. Distinctiveness and earlier rights
          matter. The source discusses invented words, personal or business
          names, signatures and distinctive signs, while identifying descriptive
          words, geographical names and surnames as matters requiring
          assessment. A mark must also satisfy the applicable restrictions on
          deceptive, unlawful or offensive content and conflicts with earlier
          registered or well-known marks. The original examples of restricted
          representations include royal or imperial crowns and references to the
          Royal Malaysian Army or Royal Malaysia Police.
        </p>
        <p>
          Trademark registration has a ten-year term from the application date
          and can be renewed for further ten-year periods, subject to the
          applicable requirements. An application may be made before actual use
          of the mark.
        </p>
        <p>
          Goods and services are classified into 45 Nice classes. The original
          guide refers to the ninth edition and separate applications for each
          class. Browse the{" "}
          <Link
            href={trademarkResources.originalClasses}
            className="font-semibold text-[#980e0d] underline underline-offset-4"
          >
            list of goods and services
          </Link>{" "}
          on our separate historical classification page.
        </p>

        <aside
          aria-labelledby="trademark-classification-note"
          className="border-l-3 border-gold bg-gold-soft px-5 py-4 text-sm leading-7"
        >
          <h2
            id="trademark-classification-note"
            className="font-semibold text-[#38251b]"
          >
            Current classification and application guidance
          </h2>
          <p className="mt-2">
            Use the current classification and accepted descriptions for your
            application. MyIPO allows goods or services in more than one class
            to be included in a single application, subject to the applicable
            requirements and class fees.
          </p>
          <a
            href={trademarkResources.application}
            className="mt-3 inline-block font-semibold text-[#980e0d] underline underline-offset-4"
          >
            MyIPO trademark application guidance
          </a>
        </aside>

        <p>
          As a brand becomes established, its name, logo or slogan can carry
          substantial business value. Investment in advertising, promotion,
          brand-building and product development makes it important to
          understand the rights supporting that identity.
        </p>
        <p>
          Do not assume a name, brand, logo or slogan is free of competing
          rights. The original guide highlights the risk of receiving a legal
          demand to stop using a mark, the cost of defending a dispute and the
          potential effect on years of brand investment. Assess the proposed
          mark and relevant earlier rights before committing to it.
        </p>
      </div>

      <section
        aria-labelledby="trademark-functions-heading"
        className="mt-10 max-w-260 border-t border-[#e9e0d5] pt-8 sm:mt-12 sm:pt-10"
      >
        <h2
          id="trademark-functions-heading"
          className="font-[Georgia,serif] text-2xl sm:text-3xl"
        >
          Functions of a trademark
        </h2>
        <ol className="mt-6 list-decimal space-y-4 pl-5 text-base leading-8 text-[#78685c] marker:font-semibold marker:text-gold-dark">
          {trademarkFunctions.map(({ title, description }) => (
            <li key={title}>
              <span className="font-semibold text-[#38251b]">{title}:</span>{" "}
              {description}
            </li>
          ))}
        </ol>
      </section>

      <section
        aria-labelledby="trademark-importance-heading"
        className="mt-10 max-w-260 border-t border-[#e9e0d5] pt-8 sm:mt-12 sm:pt-10"
      >
        <h2
          id="trademark-importance-heading"
          className="font-[Georgia,serif] text-2xl sm:text-3xl"
        >
          Importance of a trademark
        </h2>
        <p className="mt-5 text-base leading-8 text-[#78685c]">
          The original guide explains that registration is not compulsory, but
          recommends considering it as part of protecting a business identity.
          It highlights these benefits:
        </p>
        <ul className="mt-5 list-disc space-y-3 pl-5 text-base leading-8 text-[#78685c] marker:text-gold-dark">
          {trademarkBenefits.map((benefit) => (
            <li key={benefit}>{benefit}</li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="trademark-enquiry-heading"
        className="mt-10 max-w-260 border-t border-gold-border pt-8 sm:mt-12"
      >
        <h2
          id="trademark-enquiry-heading"
          className="font-[Georgia,serif] text-2xl leading-snug sm:text-3xl"
        >
          We welcome you to our Intellectual Property division.
        </h2>
        <p className="mt-4 text-sm leading-7 text-[#78685c]">
          Discuss your name, brand, logo or slogan and the goods, services and
          markets you want to cover.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-5">
          <a
            href={trademarkEnquiryHref}
            className="inline-flex items-center justify-center gap-5 rounded-[5px] border border-gold bg-[linear-gradient(#ac1513,#8d0c0b)] px-6 py-3.5 text-sm font-semibold text-white hover:bg-none hover:bg-[#7c0a09]"
          >
            Enquire about trademark registration{" "}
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
        aria-labelledby="trademark-reading-heading"
        className="mt-10 max-w-260 border-t border-[#e9e0d5] pt-8 sm:mt-12"
      >
        <h2
          id="trademark-reading-heading"
          className="font-[Georgia,serif] text-2xl sm:text-3xl"
        >
          Not sure? Explore the answers.
        </h2>
        <div className="mt-5 divide-y divide-[#e9e0d5]">
          {trademarkReading.map(({ question, href, sections }) => (
            <details key={href} className="group py-5">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-5 text-base leading-7 font-semibold text-[#980e0d] [&::-webkit-details-marker]:hidden">
                {question}
                <ChevronDown
                  size={20}
                  className="mt-1 shrink-0 text-gold-dark transition-transform group-open:rotate-180 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </summary>
              <div className="mt-5 space-y-6 text-base leading-8 text-[#78685c]">
                <ReadingSections sections={sections} />
                <Link
                  href={href}
                  className="inline-block text-xs text-[#980e0d] underline underline-offset-4"
                >
                  Read the full answer
                </Link>
              </div>
            </details>
          ))}
        </div>
        <p className="mt-6 text-xs leading-6 text-[#78685c]">
          These answers follow the original reading pages and diagrams, with
          older legal and procedural references clarified.{" "}
          <Link
            href={trademarkResources.original}
            className="text-[#980e0d] underline underline-offset-4"
          >
            Trademark registration guide
          </Link>{" "}
          ·{" "}
          <a
            href={trademarkResources.basics}
            className="text-[#980e0d] underline underline-offset-4"
          >
            Current MyIPO trademark basics
          </a>
          .
        </p>
      </section>
    </div>
  );
}
