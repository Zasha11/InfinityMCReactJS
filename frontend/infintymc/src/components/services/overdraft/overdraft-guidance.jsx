import { SectionHeading } from "../../ui/section-heading";
import { overdraftResources, overdraftSteps } from "../../../lib/overdraft";
export function OverdraftGuidance() {
  return (
    <>
      <section
        aria-labelledby="overdraft-steps-heading"
        className="border-y border-[#e9e0d5] bg-[#faf6ef]"
      >
        <div className="mx-auto max-w-360 px-6 py-16 sm:px-12 sm:py-20">
          <SectionHeading
            id="overdraft-steps-heading"
            eyebrow="PREPARE FOR THE DISCUSSION"
            title="Build a clear picture of the funding gap."
            description="Agree the scope of preparation assistance and confirm what the lender needs to assess your application."
          />
          <ol className="mt-10 grid gap-8 lg:grid-cols-3">
            {overdraftSteps.map(({ number, title, description }) => (
              <li key={number} className="border-t border-gold-border pt-6">
                <span className="text-xs font-semibold tracking-widest text-gold-dark">
                  {number}
                </span>
                <h3 className="mt-4 font-[Georgia,serif] text-2xl">{title}</h3>
                <p className="mt-4 text-sm leading-7 text-[#78685c]">
                  {description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section
        aria-labelledby="overdraft-resources-heading"
        className="mx-auto grid max-w-360 gap-10 border-b border-[#e9e0d5] px-6 py-16 sm:px-12 sm:py-20 lg:grid-cols-2 lg:gap-20"
      >
        <SectionHeading
          id="overdraft-resources-heading"
          eyebrow="CHECK THE ACTUAL OFFER"
          title="Keep the lender's conditions in view."
          description="Use current product information as a starting point, then review the terms offered for your business."
        />
        <div className="space-y-5 text-sm leading-7 text-[#78685c]">
          <p>
            Each lender sets its own eligibility, credit assessment and facility
            conditions. Confirm the application channel and document
            requirements directly with the lender.
          </p>
          <p>
            The bank resources below illustrate business overdraft features and
            disclosure documents. Use them to identify questions for your
            lender, then review the specific offer and facility agreement for
            your business.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-3 border-t border-gold-border pt-5 font-semibold text-[#980e0d]">
            <a
              href={overdraftResources.bankGuidance}
              className="underline underline-offset-4"
            >
              CIMB working capital information
            </a>
            <a
              href={overdraftResources.disclosures}
              className="underline underline-offset-4"
            >
              CIMB product disclosure sheets
            </a>
            <a
              href={overdraftResources.smeFinancing}
              className="underline underline-offset-4"
            >
              BNM SME financing information
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
