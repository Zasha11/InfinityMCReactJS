import { MalaysiaCompanyGuidance } from "./malaysia-company-guidance";
import { MalaysiaCompanySection } from "./malaysia-company-section";
import {
  malaysiaCompanyContents,
  malaysiaCompanyLegacyFees,
  malaysiaCompanyProcedures,
  malaysiaCompanyResources,
} from "../../../lib/malaysia-company";
export function MalaysiaCompanyContent() {
  return (
    <div className="mx-auto max-w-360 px-6 py-12 sm:px-12 sm:py-20">
      <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-gold-dark">
        INTERNATIONAL SERVICES
      </p>
      <h1 className="font-[Georgia,serif] text-3xl leading-tight sm:text-4xl">
        Register a Malaysia Company
      </h1>
      <p className="mt-4 text-base leading-8 text-[#78685c]">
        Build your business presence in Malaysia.
      </p>
      <p className="mt-5 max-w-260 border-l-3 border-gold pl-4 text-sm leading-7 text-[#78685c]">
        This guide follows the original nine-step registration table. Its
        Companies Act 1965 forms, costs, processing times, tax figures and
        registration methods are legacy references, not current requirements or
        a service quotation.
      </p>
      <nav
        aria-label="On this page"
        className="mt-8 rounded-lg border border-[#e9e0d5] bg-white px-5 py-4"
      >
        <ol className="flex flex-wrap gap-x-8 gap-y-3">
          {malaysiaCompanyContents.map(([id, title], index) => (
            <li key={id}>
              <a
                href={`#company-${id}`}
                className="text-sm leading-6 text-[#78685c] hover:text-[#980e0d]"
              >
                <span className="mr-3 text-xs text-gold-dark">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {title}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <div className="mt-12">
        <MalaysiaCompanySection
          id="overview"
          number="01"
          title="Registration requirements"
        >
          <p>
            Setting up a Malaysian company involves incorporation costs,
            documents and registrations to prepare for operations. The original
            page summarises these in a nine-step procedure table.
          </p>
          <p>
            Its opening requirement is at least two directors with their
            principal residence in Malaysia. That reflects the earlier framework
            described in the source.
          </p>
          <aside className="rounded-lg border-l-3 border-gold bg-gold-soft p-5">
            <h3 className="font-semibold text-[#38251b]">
              Current director requirement
            </h3>
            <p className="mt-2">
              SSM states that a private company needs at least one director
              ordinarily resident in Malaysia, with a principal place of
              residence here, and one promoter. A public company requires at
              least two such directors.
            </p>
            <a
              href={malaysiaCompanyResources.ssm}
              className="mt-3 inline-block font-semibold text-[#980e0d] underline underline-offset-4"
            >
              SSM incorporation guidance
            </a>
          </aside>
        </MalaysiaCompanySection>
        <MalaysiaCompanySection
          id="procedure"
          number="02"
          title="Procedures, time, costs & comments"
        >
          <p>
            The table retains the source order and its time, cost and comment
            columns. All figures and estimates below describe the legacy page.
            Where the source leaves a cost blank, it is marked as not stated.
          </p>
          <p id="company-table-help" className="text-xs">
            Scroll horizontally on smaller screens to read every column.
          </p>
          <div
            role="region"
            aria-label="Original company registration procedure table"
            aria-describedby="company-table-help"
            tabIndex={0}
            className="overflow-x-auto rounded-lg border border-[#e9e0d5] bg-white focus-visible:outline-3 focus-visible:outline-gold-dark focus-visible:outline-offset-4"
          >
            <table className="w-full min-w-240 table-fixed border-collapse text-left text-sm leading-7">
              <caption className="border-b border-gold-border bg-gold-soft px-5 py-4 text-left font-semibold text-[#38251b]">
                Nine registration procedures from the original guide (legacy
                details)
              </caption>
              <colgroup>
                <col className="w-[5%]" />
                <col className="w-[19%]" />
                <col className="w-[10%]" />
                <col className="w-[13%]" />
                <col className="w-[53%]" />
              </colgroup>
              <thead className="bg-[#faf6ef] text-[#38251b]">
                <tr>
                  <th scope="col" className="px-3 py-4 font-semibold">
                    No.
                  </th>
                  <th scope="col" className="px-4 py-4 font-semibold">
                    Procedure
                  </th>
                  <th scope="col" className="px-4 py-4 font-semibold">
                    Time to complete
                  </th>
                  <th scope="col" className="px-4 py-4 font-semibold">
                    Cost to complete
                  </th>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    Comment
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e9e0d5]">
                {malaysiaCompanyProcedures.map(
                  ({ number, title, time, cost, comments, feeScale }) => (
                    <tr key={number}>
                      <td className="px-3 py-6 align-top font-semibold text-gold-dark">
                        {number}
                      </td>
                      <th
                        scope="row"
                        className="px-4 py-6 align-top font-semibold text-[#38251b]"
                      >
                        {title}
                      </th>
                      <td className="px-4 py-6 align-top">{time}</td>
                      <td className="px-4 py-6 align-top">{cost}</td>
                      <td className="px-5 py-6 align-top">
                        <ul className="list-disc space-y-3 pl-5 marker:text-gold-dark">
                          {comments.map((comment) => (
                            <li key={comment}>{comment}</li>
                          ))}
                        </ul>
                        {feeScale && (
                          <div className="mt-6 border-t border-gold-border pt-5">
                            <h3 className="font-semibold text-[#38251b]">
                              Original authorised-capital fee scale
                            </h3>
                            <p className="mt-2">
                              The source also gives this separate registration
                              fee scale, payable to CCM/SSM:
                            </p>
                            <dl className="mt-4 divide-y divide-[#e9e0d5]">
                              {malaysiaCompanyLegacyFees.map(
                                ([capital, fee]) => (
                                  <div
                                    key={capital}
                                    className="grid grid-cols-[1.8fr_1fr] gap-4 py-2"
                                  >
                                    <dt>RM{capital}</dt>
                                    <dd className="text-right font-medium text-[#38251b]">
                                      RM{fee}
                                    </dd>
                                  </div>
                                ),
                              )}
                            </dl>
                            <p className="mt-3 text-xs">
                              These capital-based fees and the row&apos;s
                              RM2,550 estimate are reproduced separately as
                              shown in the source; they do not describe current
                              SSM charges.
                            </p>
                          </div>
                        )}
                      </td>
                    </tr>
                  ),
                )}
              </tbody>
            </table>
          </div>
        </MalaysiaCompanySection>
        <MalaysiaCompanyGuidance />
      </div>
    </div>
  );
}
