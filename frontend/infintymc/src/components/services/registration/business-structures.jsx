import { Link } from "../../ui/link";
import { Check, Scale } from "lucide-react";
import { SectionHeading } from "../../ui/section-heading";
import { businessStructures } from "../../../lib/business-registration";
function StructureCard({ structure }) {
  return (
    <article
      id={structure.id}
      aria-labelledby={`${structure.id}-heading`}
      className="scroll-mt-8 rounded-lg border border-[#e9e0d5] border-t-3 border-t-gold bg-white p-6 shadow-[0_6px_22px_#805d2608] sm:p-8"
    >
      <span className="text-xs font-semibold tracking-widest text-gold-dark">
        {structure.number}
      </span>
      <h3
        id={`${structure.id}-heading`}
        className="mt-4 font-[Georgia,serif] text-3xl leading-tight"
      >
        {structure.title}
      </h3>
      <p className="mt-4 text-sm leading-7 text-[#78685c]">
        {structure.summary}
      </p>
      <div className="mt-7 border-t border-[#e9e0d5] pt-6">
        <h4 className="flex items-center gap-3 text-sm font-semibold">
          <Check size={18} className="text-gold-dark" aria-hidden="true" />
          Advantages
        </h4>
        <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-7 text-[#78685c] marker:text-gold-dark">
          {structure.advantages.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <div className="mt-7 border-t border-[#e9e0d5] pt-6">
        <h4 className="flex items-center gap-3 text-sm font-semibold">
          <Scale size={18} className="text-[#980e0d]" aria-hidden="true" />
          What to consider
        </h4>
        <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-7 text-[#78685c] marker:text-gold-dark">
          {structure.considerations.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
export function BusinessStructures() {
  return (
    <section
      id="business-structures"
      aria-labelledby="structures-heading"
      className="mx-auto max-w-360 scroll-mt-8 px-6 py-16 sm:px-12 sm:py-24"
    >
      <SectionHeading
        id="structures-heading"
        eyebrow="CHOOSE YOUR STARTING POINT"
        title="Build on the right foundation."
        description="Compare sole proprietorship and partnership, and discuss company incorporation if your plans call for a different structure."
      />
      <div className="mt-10 grid items-start gap-6 lg:grid-cols-2">
        {businessStructures.map((structure) => (
          <StructureCard key={structure.id} structure={structure} />
        ))}
      </div>
      <aside
        aria-labelledby="company-option-heading"
        className="mt-6 flex flex-wrap items-center justify-between gap-6 rounded-lg border border-gold-border bg-gold-soft p-6 sm:p-8"
      >
        <div className="max-w-190">
          <h3
            id="company-option-heading"
            className="font-[Georgia,serif] text-2xl"
          >
            Considering a limited company?
          </h3>
          <p className="mt-3 text-sm leading-7 text-[#78685c]">
            Company incorporation is a separate route. Talk to us about how it
            compares with registering a sole proprietorship or partnership.
          </p>
        </div>
        <Link
          href="/services/corporate-secretarial/incorporate-company"
          className="text-sm font-semibold text-[#980e0d] underline underline-offset-4"
        >
          Explore company incorporation
        </Link>
      </aside>
    </section>
  );
}
