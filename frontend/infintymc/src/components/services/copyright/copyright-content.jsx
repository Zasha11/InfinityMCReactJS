import { ArrowRight, Phone } from "lucide-react";
import {
  copyrightEligibility,
  copyrightEnquiryHref,
  copyrightResources,
  copyrightTopics,
} from "../../../lib/copyright-notification";
export function CopyrightContent() {
  return (
    <div className="mx-auto max-w-360 px-6 py-12 sm:px-12 sm:py-20">
      <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-gold-dark">
        INTELLECTUAL PROPERTY
      </p>
      <h1 className="font-[Georgia,serif] text-3xl leading-tight sm:text-4xl">
        Register Your Copyright
      </h1>
      <p className="mt-4 text-base leading-8 text-[#78685c]">
        Understand the legal rights behind your creative work.
      </p>

      <div className="mt-10 max-w-260 space-y-6 text-base leading-8 text-[#78685c]">
        <p>
          Copyright gives an owner exclusive rights over a protected work for a
          specified period. In Malaysia, it is governed by the Copyright Act
          1987, as amended.
        </p>
        <p>
          The original guide traces the Act and its 1990 amendment to the
          standards of the Berne Convention 1886, and notes further amendments
          in 1996, 1997 and 2000. These are part of the legislative history
          rather than a complete account of subsequent amendments.
        </p>
        <p>
          Copyright protection arises automatically for qualifying works. The
          source sets out these conditions:
        </p>
        <ol className="list-decimal space-y-2 pl-5 marker:font-semibold marker:text-gold-dark">
          {copyrightEligibility.map((condition) => (
            <li key={condition}>{condition}</li>
          ))}
        </ol>
        <p>
          The source recommends a statutory declaration asserting ownership
          under section 42 of the Copyright Act 1987. A declaration meeting the
          section&apos;s requirements can be admitted in proceedings and provide
          prima facie evidence of the facts it contains.
        </p>
      </div>

      <aside
        aria-labelledby="copyright-notification-note"
        className="mt-8 max-w-260 border-l-3 border-gold bg-gold-soft px-5 py-4 text-sm leading-7 text-[#78685c]"
      >
        <h2
          id="copyright-notification-note"
          className="font-semibold text-[#38251b]"
        >
          Automatic protection and voluntary notification
        </h2>
        <p className="mt-2">
          The original statement that there is no formal registration system
          needs this clarification: MyIPO offers voluntary copyright
          notification. Notification is not a condition for copyright to exist,
          and it does not by itself settle an ownership dispute.
        </p>
        <a
          href={copyrightResources.notification}
          className="mt-3 inline-block font-semibold text-[#980e0d] underline underline-offset-4"
        >
          MyIPO voluntary copyright notification
        </a>
      </aside>

      <div className="mt-10 max-w-260 sm:mt-12">
        {copyrightTopics.map(({ id, title, paragraphs, items, ordered }) => (
          <section
            key={id}
            id={`copyright-${id}`}
            aria-labelledby={`copyright-${id}-heading`}
            className="scroll-mt-8 border-b border-[#e9e0d5] py-8 first:pt-0 sm:py-10"
          >
            <h2
              id={`copyright-${id}-heading`}
              className="font-[Georgia,serif] text-2xl leading-snug sm:text-3xl"
            >
              {title}
            </h2>
            <div className="mt-4 space-y-5 text-base leading-8 text-[#78685c]">
              {paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {items &&
                (ordered ? (
                  <ol className="list-decimal space-y-2 pl-5 marker:text-gold-dark">
                    {items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ol>
                ) : (
                  <ul className="list-disc space-y-2 pl-5 marker:text-gold-dark">
                    {items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ))}
            </div>
          </section>
        ))}

        <section
          aria-labelledby="copyright-enquiry-heading"
          className="pt-10 sm:pt-12"
        >
          <h2
            id="copyright-enquiry-heading"
            className="font-[Georgia,serif] text-2xl leading-snug sm:text-3xl"
          >
            We welcome you to our Intellectual Property division.
          </h2>
          <p className="mt-4 text-sm leading-7 text-[#78685c]">
            Discuss your creative work, ownership records and copyright
            assistance with our team.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-5">
            <a
              href={copyrightEnquiryHref}
              className="inline-flex items-center justify-center gap-5 rounded-[5px] border border-gold bg-[linear-gradient(#ac1513,#8d0c0b)] px-6 py-3.5 text-sm font-semibold text-white hover:bg-none hover:bg-[#7c0a09]"
            >
              Enquire about copyright assistance{" "}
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
            Original source credit: MyIPO. The topics follow the original guide,
            with older statements clarified using current official guidance.
          </p>
          <nav
            aria-label="Copyright resources"
            className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-[#980e0d]"
          >
            <a
              href={copyrightResources.basics}
              className="underline underline-offset-4"
            >
              MyIPO copyright basics
            </a>
            <a
              href={copyrightResources.tribunal}
              className="underline underline-offset-4"
            >
              Copyright Tribunal guidance
            </a>
            <a
              href={copyrightResources.act}
              className="underline underline-offset-4"
            >
              Copyright Act 1987 (PDF)
            </a>
          </nav>
        </section>
      </div>
    </div>
  );
}
