import { ArrowRight, ArrowUpRight, Phone } from "lucide-react";
import {
  stockControlBenefits,
  stockControlEnquiryHref,
  stockControlOriginalProductHref,
  stockControlProductHref,
} from "../../../lib/stock-control";
export function StockControlContent() {
  return (
    <div className="mx-auto max-w-360 px-6 py-12 sm:px-12 sm:py-20">
      <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-gold-dark">
        ACCOUNTS &amp; TAXATION
      </p>
      <h1 className="font-[Georgia,serif] text-3xl leading-tight sm:text-4xl">
        Set a Stock Control System
      </h1>
      <p className="mt-4 text-base leading-8 text-[#78685c]">
        Keep your company&apos;s inventory information within reach.
      </p>

      <div className="mt-10 max-w-260 space-y-6 text-base leading-8 text-[#78685c]">
        <p>
          Bills, vouchers, bank-in slips and statements accumulate as daily
          transactions change your business records. Accurate record keeping
          matters. Computerising these routine transactions can improve office
          efficiency and support employee productivity.
        </p>
        <p>
          The original guide introduces the{" "}
          <strong className="font-semibold text-[#38251b]">
            UBS Stock Control System
          </strong>{" "}
          as a way to organise inventory systematically and access up-to-date
          information about the different stock items available. The information
          depends on stock movements being entered accurately and promptly.
        </p>
        <div>
          <p>Explore the detailed UBS inventory software features:</p>
          <a
            href={stockControlProductHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-3 font-semibold text-[#980e0d] underline underline-offset-4"
          >
            UBS Inventory Software <ArrowUpRight size={18} aria-hidden="true" />
          </a>
          <p className="mt-2 text-xs leading-6">
            The source links to an older product page.{" "}
            <a
              href={stockControlOriginalProductHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#980e0d] underline underline-offset-4"
            >
              View the original product link
            </a>
            . Confirm the current edition, functions and setup requirements
            before proceeding.
          </p>
        </div>
        <p>
          If inventory records are becoming difficult to track or manual stock
          control is no longer manageable for your team, consider a stock
          control system with the following benefits:
        </p>
        <ol
          aria-label="Stock control system benefits"
          className="list-decimal space-y-3 pl-5 marker:font-semibold marker:text-gold-dark"
        >
          {stockControlBenefits.map((benefit) => (
            <li key={benefit}>{benefit}</li>
          ))}
        </ol>
      </div>

      <section
        aria-labelledby="stock-control-enquiry-heading"
        className="mt-10 max-w-260 border-t border-gold-border pt-8 sm:mt-12"
      >
        <h2
          id="stock-control-enquiry-heading"
          className="font-[Georgia,serif] text-2xl leading-snug sm:text-3xl"
        >
          We welcome you to our Accounts &amp; Taxation division.
        </h2>
        <p className="mt-4 text-sm leading-7 text-[#78685c]">
          Discuss the stock control arrangements that support effective
          management and business growth.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-5">
          <a
            href={stockControlEnquiryHref}
            className="inline-flex items-center justify-center gap-5 rounded-[5px] border border-gold bg-[linear-gradient(#ac1513,#8d0c0b)] px-6 py-3.5 text-sm font-semibold text-white hover:bg-none hover:bg-[#7c0a09]"
          >
            Enquire about stock control{" "}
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
  );
}
