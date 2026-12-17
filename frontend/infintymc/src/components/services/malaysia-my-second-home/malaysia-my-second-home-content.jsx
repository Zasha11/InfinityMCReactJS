import { ArrowDown } from "lucide-react";
import { Mm2hAreas } from "./malaysia-my-second-home-areas";
import { Mm2hList, Mm2hSection } from "./mm2h-section";
import {
  mm2hApplicationFinance,
  mm2hApplicationFlow,
  mm2hApprovalFinance,
  mm2hContents,
  mm2hDirectApplicationNote,
  mm2hLicenceSections,
  mm2hMedicalBonds,
  mm2hRenewalDocuments,
  mm2hResources,
  mm2hTerminationDocuments,
  mm2hTerminationSteps,
} from "../../../lib/malaysia-my-second-home";
function FinanceTable({ label, rows }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-[#e9e0d5] bg-white">
      <table
        aria-label={label}
        className="w-full min-w-120 border-collapse text-left text-sm leading-7"
      >
        <tbody className="divide-y divide-[#e9e0d5]">
          {rows.map(({ group, requirements }) => (
            <tr key={group}>
              <th
                scope="row"
                className="w-1/4 bg-gold-soft px-5 py-5 align-top font-semibold text-[#38251b]"
              >
                {group}
              </th>
              <td className="px-5 py-5">
                <Mm2hList items={requirements} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export function Mm2hContent() {
  return (
    <div className="mx-auto max-w-360 px-6 py-12 sm:px-12 sm:py-20">
      <header className="mb-8">
        <h1 className="font-[Georgia,serif] text-3xl leading-tight sm:text-4xl">
          Malaysia My 2nd Home
        </h1>
        <p className="mt-4 text-base leading-8 text-[#78685c]">
          Make your tropical dream to come true
        </p>
      </header>
      <aside
        aria-label="About this guide"
        className="mb-12 border-l-3 border-gold bg-gold-soft px-5 py-4 text-sm leading-7 text-[#78685c]"
      >
        This reproduces the original MM2H guide. Its financial figures, fees and
        procedures are historical.{" "}
        <a
          href={mm2hResources.federal}
          className="font-semibold text-[#980e0d] underline underline-offset-4"
        >
          Check current programme requirements
        </a>{" "}
        before applying.
      </aside>
      <div className="grid items-start gap-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
        <nav
          aria-label="On this page"
          className="rounded-lg border border-[#e9e0d5] bg-white p-6 lg:sticky lg:top-8"
        >
          <p className="mb-5 text-xs font-semibold tracking-widest text-gold-dark">
            ON THIS PAGE
          </p>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {mm2hContents.map(([id, title], index) => (
              <li key={id}>
                <a
                  href={`#mm2h-${id}`}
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
        <article data-mm2h-source className="min-w-0">
          <Mm2hAreas />
          <Mm2hSection id="financial" number="03" title="Financial Requirement">
            <p>
              Applicants are expected to support themselves on this program in
              Malaysia.
            </p>
            <h3 className="font-[Georgia,serif] text-2xl text-[#38251b]">
              Upon application:
            </h3>
            <FinanceTable
              label="Upon application"
              rows={mm2hApplicationFinance}
            />
            <h3 className="font-[Georgia,serif] text-2xl text-[#38251b]">
              Upon Approval:
            </h3>
            <p>
              Upon receipt of the “conditional approval letter” from Immigration
              Department of Malaysia, the applicants are required to comply with
              the following financial criteria.
            </p>
            <FinanceTable label="Upon approval" rows={mm2hApprovalFinance} />
            <div className="divide-y divide-[#e9e0d5] rounded-lg border border-[#e9e0d5] bg-white">
              {mm2hMedicalBonds.map(({ title, points }) => (
                <section key={title} className="p-5">
                  <h3 className="mb-3 font-[Georgia,serif] text-2xl text-[#38251b]">
                    {title}
                  </h3>
                  <Mm2hList items={points} />
                </section>
              ))}
            </div>
            <p className="font-semibold italic text-[#38251b]">
              {mm2hDirectApplicationNote}
            </p>
          </Mm2hSection>
          <Mm2hSection id="applications" number="04" title="New applications">
            <ol data-mm2h-diagram className="mx-auto max-w-160">
              {mm2hApplicationFlow.map((description, index) => (
                <li key={description}>
                  <div className="rounded-lg border border-gold-border border-t-3 border-t-gold bg-white p-6 text-center">
                    <h3 className="text-xs font-semibold tracking-widest text-gold-dark">
                      Step {index + 1}:
                    </h3>
                    <p className="mt-3">{description}</p>
                  </div>
                  {index < mm2hApplicationFlow.length - 1 && (
                    <ArrowDown
                      className="mx-auto my-3 text-gold-dark"
                      size={24}
                      aria-hidden="true"
                    />
                  )}
                </li>
              ))}
            </ol>
          </Mm2hSection>
          <Mm2hSection
            id="termination"
            number="05"
            title="Termination as participant"
          >
            <h3 className="font-semibold text-[#38251b]">
              Step 1: Applicant should forward the following documents to the
              MM2H Centre.
            </h3>
            <Mm2hList items={mm2hTerminationDocuments} />
            <p className="font-semibold text-[#38251b]">
              **The letter or termination will be issued to applicant within 1
              day from the date of submission
            </p>
            <h3 className="font-semibold text-[#38251b]">Step 2:</h3>
            <Mm2hList items={mm2hTerminationSteps} />
          </Mm2hSection>
          <Mm2hSection id="renewal" number="06" title="Renewal">
            <h3 className="font-[Georgia,serif] text-2xl text-[#38251b]">
              After 5 year period
            </h3>
            <Mm2hList
              items={[
                "Applicant must be present in person at the Immigration Department of Malaysia or State Immigration Department which issued the initial approval.",
              ]}
            />
            <ul className="list-disc space-y-2 pl-5 marker:text-gold-dark">
              <li>
                Applicant should bring the following documents and payment:
                <div className="mt-3">
                  <Mm2hList items={mm2hRenewalDocuments} ordered alphabetical />
                </div>
              </li>
            </ul>
            <p className="font-semibold text-[#38251b]">
              **The extension process takes approximately 7 days from the date
              of submission.
            </p>
          </Mm2hSection>
          <Mm2hSection
            id="licensing"
            number="07"
            title="Guidelines for applying for a license in the state of business tourism operations. (Malaysia My Second Home Programme)"
          >
            <div className="divide-y divide-[#e9e0d5]">
              {mm2hLicenceSections.map(({ title, points, note }) => (
                <section key={title} className="py-6 first:pt-0">
                  <h3 className="mb-3 font-[Georgia,serif] text-2xl text-[#38251b]">
                    {title}
                  </h3>
                  <Mm2hList items={points} />
                  {note && (
                    <p className="mt-4 font-semibold text-[#38251b]">{note}</p>
                  )}
                </section>
              ))}
            </div>
          </Mm2hSection>
        </article>
      </div>
    </div>
  );
}
