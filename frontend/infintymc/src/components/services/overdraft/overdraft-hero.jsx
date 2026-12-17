import { Link } from "../../ui/link";
import { ArrowDown, ArrowUpRight, Wallet } from "lucide-react";
import { overdraftEnquiryHref } from "../../../lib/overdraft";
export function OverdraftHero() {
  return (
    <section
      aria-labelledby="overdraft-heading"
      className="border-b border-gold-border bg-[linear-gradient(120deg,#fffdf9,var(--brand-gold-soft))]"
    >
      <div className="mx-auto max-w-360 px-6 py-12 sm:px-12 sm:py-20">
        <nav
          aria-label="Breadcrumb"
          className="mb-12 text-xs leading-6 text-[#78685c]"
        >
          <ol className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <li>
              <Link href="/" className="hover:text-[#980e0d]">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>Loan &amp; Licensing</li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">Get an overdraft</li>
          </ol>
        </nav>
        <div className="grid items-center gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="mb-5 text-xs font-semibold tracking-[0.18em] text-gold-dark">
              LOAN &amp; LICENSING
            </p>
            <h1
              id="overdraft-heading"
              className="font-[Georgia,serif] text-5xl leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl"
            >
              Get an
              <br />
              <span className="text-[#980e0d]">overdraft.</span>
            </h1>
            <p className="mt-7 max-w-150 text-base leading-8 text-[#78685c]">
              Understand an overdraft as a business funding option. Discuss your
              cash flow needs and application preparation with Infinity.
            </p>
            <a
              href="#overdraft-considerations"
              className="mt-8 inline-flex items-center gap-5 border-b border-gold pb-2 text-sm font-semibold text-[#980e0d]"
            >
              Explore business overdrafts{" "}
              <ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="border border-gold/40 bg-[#980e0d] p-8 text-[#fff6eb] sm:p-12">
            <Wallet
              size={48}
              strokeWidth={1.25}
              className="text-gold-light"
              aria-hidden="true"
            />
            <p className="mt-8 font-[Georgia,serif] text-3xl leading-snug">
              Understand your cash flow.
              <br />
              Plan the funding around it.
            </p>
            <p className="mt-5 text-sm leading-7 text-[#f1dcd0]">
              Start with the gap between payments and collections, then consider
              the limit, costs and repayment obligations.
            </p>
            <a
              href={overdraftEnquiryHref}
              className="mt-8 flex items-center justify-between gap-4 border-t border-white/25 pt-6 text-sm font-semibold text-gold-light hover:underline hover:underline-offset-4"
            >
              Discuss your overdraft enquiry{" "}
              <ArrowUpRight size={22} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
