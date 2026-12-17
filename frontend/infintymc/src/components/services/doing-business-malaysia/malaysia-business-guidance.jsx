import { ArrowUpRight } from "lucide-react";
import { malaysiaBusinessReferences } from "../../../lib/doing-business-malaysia";
export function MalaysiaBusinessGuidance() {
  return (
    <section
      aria-labelledby="malaysia-business-references-heading"
      className="border-y border-[#e9e0d5] py-10 sm:py-14"
    >
      <h2
        id="malaysia-business-references-heading"
        className="font-[Georgia,serif] text-3xl leading-tight sm:text-4xl"
      >
        See what they say about Malaysia
      </h2>
      <div className="mt-8 max-w-260 space-y-7">
        {malaysiaBusinessReferences.map(({ title, description, href }) => (
          <article key={href}>
            <h3 className="font-[Georgia,serif] text-2xl">
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-[#980e0d] underline underline-offset-4"
              >
                {title}
                <ArrowUpRight
                  size={18}
                  className="shrink-0"
                  aria-hidden="true"
                />
              </a>
            </h3>
            <p className="mt-3 text-sm leading-7 text-[#78685c]">
              {description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
