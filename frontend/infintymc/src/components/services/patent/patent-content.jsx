import { ArrowRight, Phone } from "lucide-react";
import {
  geographicalIndicationQuestions,
  industrialDesignQuestions,
  patentEnquiryHref,
  patentQuestions,
  patentResources,
} from "../../../lib/patent-registration";
function ProtectionQuestions({ questions }) {
  return (
    <div className="mt-8 space-y-8">
      {questions.map(({ question, paragraphs, points }) => (
        <section key={question}>
          <h3 className="font-[Georgia,serif] text-2xl leading-snug text-[#38251b]">
            {question}
          </h3>
          <div className="mt-3 space-y-4 text-base leading-8 text-[#78685c]">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {points && (
              <ol className="list-[lower-roman] space-y-2 pl-6 marker:text-gold-dark">
                {points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ol>
            )}
          </div>
        </section>
      ))}
    </div>
  );
}
export function PatentContent() {
  return (
    <div className="mx-auto max-w-360 px-6 py-12 sm:px-12 sm:py-20">
      <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-gold-dark">
        INTELLECTUAL PROPERTY
      </p>
      <h1 className="font-[Georgia,serif] text-3xl leading-tight sm:text-4xl">
        Register Your Patent &amp; Others
      </h1>
      <p className="mt-4 text-base leading-8 text-[#78685c]">
        Protect your invention and other intellectual property.
      </p>
      <nav
        aria-label="On this page"
        className="mt-8 flex flex-wrap gap-x-8 gap-y-3 border-y border-[#e9e0d5] py-4 text-sm font-semibold text-[#980e0d]"
      >
        <a href="#patent-overview" className="underline underline-offset-4">
          Patents &amp; utility innovations
        </a>
        <a
          href="#patent-industrial-design"
          className="underline underline-offset-4"
        >
          Industrial design
        </a>
        <a
          href="#patent-geographical-indication"
          className="underline underline-offset-4"
        >
          Geographical indication
        </a>
      </nav>

      <div className="mt-10 max-w-260">
        <section
          id="patent-overview"
          aria-labelledby="patent-overview-heading"
          className="scroll-mt-8 border-b border-[#e9e0d5] pb-10 sm:pb-14"
        >
          <h2
            id="patent-overview-heading"
            className="font-[Georgia,serif] text-3xl leading-tight"
          >
            Patent
          </h2>
          <div className="mt-5 space-y-5 text-base leading-8 text-[#78685c]">
            <p>
              A patent grants exclusive rights over an invention: a product or
              process offering a new way of doing something or a technical
              solution to a problem.
            </p>
            <p>
              It gives its owner control over the invention within the rights
              granted by law for a limited period, generally 20 years from
              filing, subject to the applicable requirements.
            </p>
          </div>
          <ProtectionQuestions questions={patentQuestions} />
          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-[#980e0d]">
            <a
              href={patentResources.patents}
              className="underline underline-offset-4"
            >
              MyIPO patent and utility innovation guidance
            </a>
            <a
              href={patentResources.patentsAct}
              className="underline underline-offset-4"
            >
              Patents Act and foreign-filing requirements (PDF)
            </a>
          </div>
        </section>

        <section
          id="patent-industrial-design"
          aria-labelledby="patent-industrial-design-heading"
          className="scroll-mt-8 border-b border-[#e9e0d5] py-10 sm:py-14"
        >
          <p className="mb-3 text-xs font-semibold tracking-widest text-gold-dark">
            OTHERS — 1
          </p>
          <h2
            id="patent-industrial-design-heading"
            className="font-[Georgia,serif] text-3xl leading-tight"
          >
            Industrial Design
          </h2>
          <p className="mt-5 text-base leading-8 text-[#78685c]">
            Industrial design concerns an article&apos;s visual appearance. It
            may include three-dimensional features such as shape and
            configuration, or two-dimensional features such as pattern and
            ornamentation, applied through an industrial process and judged by
            the appearance of the finished article.
          </p>
          <ProtectionQuestions questions={industrialDesignQuestions} />
          <a
            href={patentResources.designs}
            className="mt-7 inline-block text-sm font-semibold text-[#980e0d] underline underline-offset-4"
          >
            Current MyIPO industrial design guidance
          </a>
        </section>

        <section
          id="patent-geographical-indication"
          aria-labelledby="patent-geographical-indication-heading"
          className="scroll-mt-8 border-b border-[#e9e0d5] py-10 sm:py-14"
        >
          <p className="mb-3 text-xs font-semibold tracking-widest text-gold-dark">
            OTHERS — 2
          </p>
          <h2
            id="patent-geographical-indication-heading"
            className="font-[Georgia,serif] text-3xl leading-tight"
          >
            Geographical Indication
          </h2>
          <div className="mt-5 space-y-5 text-base leading-8 text-[#78685c]">
            <p>
              A geographical indication identifies goods from a country, region
              or locality where a quality, reputation or other characteristic is
              linked to that geographical origin. The original page cites the
              Geographical Indications Act 2000; current MyIPO guidance uses the
              Geographical Indications Act 2022.
            </p>
            <p>
              The source highlights Sarawak Pepper and its reputation for
              quality. It also lists Sabah Tea, Tenom Coffee, Borneo Virgin
              Coconut Oil and Sabah Seaweed as examples from Sabah.
            </p>
          </div>
          <ProtectionQuestions questions={geographicalIndicationQuestions} />
          <a
            href={patentResources.geographicalIndications}
            className="mt-7 inline-block text-sm font-semibold text-[#980e0d] underline underline-offset-4"
          >
            Current MyIPO geographical indication guidance
          </a>
        </section>

        <section
          aria-labelledby="patent-enquiry-heading"
          className="pt-10 sm:pt-14"
        >
          <h2
            id="patent-enquiry-heading"
            className="font-[Georgia,serif] text-2xl leading-snug sm:text-3xl"
          >
            We welcome you to our Intellectual Property division.
          </h2>
          <p className="mt-4 text-sm leading-7 text-[#78685c]">
            Discuss the protection relevant to your invention, design or goods
            with our team.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-5">
            <a
              href={patentEnquiryHref}
              className="inline-flex items-center justify-center gap-5 rounded-[5px] border border-gold bg-[linear-gradient(#ac1513,#8d0c0b)] px-6 py-3.5 text-sm font-semibold text-white hover:bg-none hover:bg-[#7c0a09]"
            >
              Enquire about patents and other IP{" "}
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
          <p className="mt-8 text-xs leading-6 text-[#78685c]">
            Original source credit: MyIPO. This page retains the original topics
            and order, with older terms and legal references identified
            alongside current guidance.
          </p>
        </section>
      </div>
    </div>
  );
}
