import { ManufacturingSarawakGuidance } from "./manufacturing-sarawak-guidance";
import {
  ManufacturingList,
  ManufacturingSection,
} from "./manufacturing-section";
import {
  manufacturingSarawakAuthorities,
  manufacturingSarawakContents,
  manufacturingSarawakDocuments,
  manufacturingSarawakResources,
  manufacturingSarawakRoutes,
} from "../../../lib/manufacturing-sarawak";
export function ManufacturingSarawakContent() {
  return (
    <div className="mx-auto max-w-360 px-6 py-12 sm:px-12 sm:py-20">
      <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-gold-dark">
        INTERNATIONAL SERVICES
      </p>
      <h1 className="font-[Georgia,serif] text-3xl leading-tight sm:text-4xl">
        Manufacturing in Sarawak
      </h1>
      <p className="mt-4 text-base leading-8 text-[#78685c]">
        Enhancing productivity in the Land of the Hornbill.
      </p>
      <p className="mt-5 max-w-260 border-l-3 border-gold pl-4 text-sm leading-7 text-[#78685c]">
        This guide follows the original page&apos;s application, document and
        approval sequence. Older agency names, forms and submission arrangements
        are retained as source references; confirm the current requirements with
        the responsible authorities.
      </p>
      <div className="mt-12 grid items-start gap-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
        <nav
          aria-label="On this page"
          className="rounded-lg border border-[#e9e0d5] bg-white p-6 lg:sticky lg:top-8"
        >
          <p className="mb-5 text-xs font-semibold tracking-widest text-gold-dark">
            ON THIS PAGE
          </p>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {manufacturingSarawakContents.map(([id, title], index) => (
              <li key={id}>
                <a
                  href={`#manufacturing-${id}`}
                  className="flex items-baseline gap-3 text-sm leading-6 text-[#78685c] hover:text-[#980e0d]"
                >
                  <span className="text-xs text-gold-dark">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="min-w-0">
          <ManufacturingSection
            id="overview"
            number="01"
            title="Manufacturing in Sarawak"
          >
            <p>
              The original guide describes Industrial Coordination Committee
              (ICC) approval or support for entrepreneurs and investors
              establishing manufacturing projects in Sarawak. It distinguishes
              the application routes by shareholders&apos; funds and the number
              of full-time employees.
            </p>
            <aside className="rounded-lg border-l-3 border-gold bg-gold-soft p-5">
              <h3 className="font-semibold text-[#38251b]">
                Current federal licensing benchmark
              </h3>
              <p className="mt-2">
                MIDA states that a manufacturing company with shareholders&apos;
                funds of RM2.5 million or above, or 75 or more full-time paid
                employees, must apply for a manufacturing licence, subject to
                applicable rules and exceptions. Either benchmark can trigger
                the requirement.
              </p>
              <p className="mt-3">
                Check any exemption route with MIDA and review Sarawak&apos;s
                state permit or support requirements separately through MINTRED.
              </p>
              <a
                href={manufacturingSarawakResources.mida}
                className="mt-3 inline-block font-semibold text-[#980e0d] underline underline-offset-4"
              >
                MIDA approval and licensing guidance
              </a>
            </aside>
          </ManufacturingSection>
          <ManufacturingSection
            id="procedure"
            number="02"
            title="The procedure to apply"
          >
            <p>
              The two submission routes below follow the original guide. The
              listed office names and paper forms describe that source
              procedure; use the current authority checklist and application
              channel when submitting.
            </p>
            <ol className="divide-y divide-[#e9e0d5] border-y border-[#e9e0d5]">
              {manufacturingSarawakRoutes.map(
                ({ title, description, form, recipients, copies }, index) => (
                  <li key={title} className="py-7">
                    <h3 className="font-[Georgia,serif] text-2xl text-[#38251b]">
                      {index + 1}. {title}
                    </h3>
                    <p className="mt-4">{description}</p>
                    <dl className="mt-5 space-y-5 rounded-lg border border-[#e9e0d5] bg-white p-5 sm:p-6">
                      <div>
                        <dt className="font-semibold text-[#38251b]">
                          Application form
                        </dt>
                        <dd className="mt-1">{form}</dd>
                      </div>
                      <div>
                        <dt className="mb-2 font-semibold text-[#38251b]">
                          Collect from and return to
                        </dt>
                        <dd>
                          <ManufacturingList items={recipients} />
                        </dd>
                      </div>
                      <div>
                        <dt className="mb-2 font-semibold text-[#38251b]">
                          With a copy to
                        </dt>
                        <dd>
                          <ManufacturingList items={copies} />
                        </dd>
                      </div>
                    </dl>
                  </li>
                ),
              )}
            </ol>
            <p>
              MINTRED now provides manufacturing permit information through its
              eICC service. Confirm the state process alongside the applicable
              MIDA manufacturing licence or exemption route.
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-3 font-semibold text-[#980e0d]">
              <a
                href={manufacturingSarawakResources.mintred}
                className="underline underline-offset-4"
              >
                MINTRED manufacturing permit information
              </a>
              <a
                href={manufacturingSarawakResources.applications}
                className="underline underline-offset-4"
              >
                InvestMalaysia application portal
              </a>
            </div>
          </ManufacturingSection>
          <ManufacturingSection
            id="documents"
            number="03"
            title="Documents required"
          >
            <p>
              The original page separates the supporting documents by business
              structure:
            </p>
            <ol className="space-y-8">
              {manufacturingSarawakDocuments.map(({ title, points }, index) => (
                <li key={title}>
                  <h3 className="mb-4 font-[Georgia,serif] text-2xl text-[#38251b]">
                    {index + 1}. {title}
                  </h3>
                  <ManufacturingList items={points} />
                </li>
              ))}
            </ol>
            <p className="rounded-lg border border-gold-border bg-gold-soft p-5">
              Forms 24, 32A and 49 and the constitutional documents above
              reflect the original checklist. Confirm the current company
              records, equivalents, certification and project documents required
              by the relevant authority.
            </p>
          </ManufacturingSection>
          <ManufacturingSection
            id="approvals"
            number="04"
            title="Other approvals, permits & authorities"
          >
            <p>
              In addition to ICC approval or support, the source identifies
              other permissions to review before factory construction, machinery
              installation or operation. Requirements depend on the site and
              industry.
            </p>
            <div className="overflow-x-auto rounded-lg border border-[#e9e0d5] bg-white">
              <table className="w-full min-w-140 border-collapse text-left text-sm leading-7">
                <caption className="border-b border-gold-border bg-gold-soft px-5 py-4 text-left font-semibold text-[#38251b]">
                  Authorities and subjects listed in the original guide
                </caption>
                <thead className="bg-[#faf6ef] text-[#38251b]">
                  <tr>
                    <th scope="col" className="w-12 px-5 py-3 font-semibold">
                      No.
                    </th>
                    <th scope="col" className="w-1/2 px-5 py-3 font-semibold">
                      Authority named in the source
                    </th>
                    <th scope="col" className="px-5 py-3 font-semibold">
                      Approval or subject area
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e9e0d5]">
                  {manufacturingSarawakAuthorities.map(
                    ({ authority, subject }, index) => (
                      <tr key={authority}>
                        <td className="px-5 py-4 align-top text-gold-dark">
                          {index + 1}
                        </td>
                        <th
                          scope="row"
                          className="px-5 py-4 align-top font-semibold text-[#38251b]"
                        >
                          {authority}
                        </th>
                        <td className="px-5 py-4 align-top">{subject}</td>
                      </tr>
                    ),
                  )}
                </tbody>
              </table>
            </div>
            <p>
              The table retains the agency names used on the source page.
              Confirm the current responsible agency and scope for each
              approval. For environmental matters in Sarawak, also review the
              Natural Resources and Environment Board&apos;s prescribed
              activities and other applicable environmental requirements.
            </p>
            <a
              href={manufacturingSarawakResources.environment}
              className="inline-block font-semibold text-[#980e0d] underline underline-offset-4"
            >
              NREB prescribed activities
            </a>
          </ManufacturingSection>
          <ManufacturingSarawakGuidance />
        </div>
      </div>
    </div>
  );
}
