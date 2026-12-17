import { Link } from "../../ui/link";
import { SectionHeading } from "../../ui/section-heading";
import { overdraftConsiderations } from "../../../lib/overdraft";
export function OverdraftConsiderations() {
  return (
    <section
      id="overdraft-considerations"
      aria-labelledby="overdraft-considerations-heading"
      className="mx-auto max-w-360 scroll-mt-8 px-6 py-16 sm:px-12 sm:py-24"
    >
      <SectionHeading
        id="overdraft-considerations-heading"
        eyebrow="UNDERSTAND THE FACILITY"
        title="Look at the terms behind the limit."
        description="Consider how an overdraft would work within your operating cycle, including its costs and conditions for continued access."
      />
      <div className="mt-10 grid items-start gap-6 lg:grid-cols-3">
        {overdraftConsiderations.map(
          ({ number, title, description, points }) => (
            <article
              key={number}
              aria-labelledby={`overdraft-consideration-${number}`}
              className="rounded-lg border border-[#e9e0d5] border-t-3 border-t-gold bg-white p-6 shadow-[0_6px_22px_#805d2608] sm:p-8"
            >
              <span className="text-xs font-semibold tracking-widest text-gold-dark">
                {number}
              </span>
              <h3
                id={`overdraft-consideration-${number}`}
                className="mt-4 font-[Georgia,serif] text-3xl leading-tight"
              >
                {title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-[#78685c]">
                {description}
              </p>
              <ul className="mt-7 list-disc space-y-3 border-t border-[#e9e0d5] pt-6 pl-5 text-sm leading-7 text-[#78685c] marker:text-gold-dark">
                {points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ),
        )}
      </div>
      <aside
        aria-labelledby="overdraft-alternatives-heading"
        className="mt-6 flex flex-wrap items-center justify-between gap-6 rounded-lg border border-gold-border bg-gold-soft p-6 sm:p-8"
      >
        <div className="max-w-190">
          <h3
            id="overdraft-alternatives-heading"
            className="font-[Georgia,serif] text-2xl"
          >
            Consider your wider financing needs.
          </h3>
          <p className="mt-3 text-sm leading-7 text-[#78685c]">
            Explore working capital, trade, property and equipment financing
            alongside the overdraft option.
          </p>
        </div>
        <Link
          href="/services/loan-licensing/company-loan"
          className="text-sm font-semibold text-[#980e0d] underline underline-offset-4"
        >
          Explore company financing
        </Link>
      </aside>
    </section>
  );
}
