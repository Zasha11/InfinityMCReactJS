import { ScoreInvestmentsGuidance } from "./score-investments-guidance";
import { ScoreList, ScoreSection } from "./score-section";
import {
  scoreBenefits,
  scoreGrowthNodes,
  scoreIncentives,
  scoreInvestmentReasons,
  scoreInvestmentsContents,
  scoreInvestmentsResources,
  scoreOverview,
  scorePhases,
  scorePriorityIndustries,
  scorePrivateInvestment,
  scoreSarawakReasons,
  scoreStrategies,
} from "../../../lib/score-investments";
export function ScoreInvestmentsContent() {
  return (
    <div className="mx-auto max-w-360 px-6 py-12 sm:px-12 sm:py-20">
      <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-gold-dark">
        INTERNATIONAL SERVICES
      </p>
      <h1 className="font-[Georgia,serif] text-3xl leading-tight sm:text-4xl">
        SCORE Investments
      </h1>
      <p className="mt-4 text-base leading-8 text-[#78685c]">
        Take the first step towards your business ambitions in Sarawak.
      </p>
      <p className="mt-5 max-w-260 border-l-3 border-gold pl-4 text-sm leading-7 text-[#78685c]">
        This guide follows the original SCORE presentation. Its early growth
        nodes, dated development targets and incentive lists describe the
        original plan. Confirm current project requirements with RECODA and
        MIDA.
      </p>
      <div className="mt-12 grid items-start gap-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
        <nav
          aria-label="On this page"
          className="rounded-lg border border-[#e9e0d5] bg-white p-6 lg:sticky lg:top-8 lg:max-h-[calc(100dvh-4rem)] lg:overflow-y-auto"
        >
          <p className="mb-5 text-xs font-semibold tracking-widest text-gold-dark">
            ON THIS PAGE
          </p>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {scoreInvestmentsContents.map(([id, title], index) => (
              <li key={id}>
                <a
                  href={`#score-${id}`}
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
          <ScoreSection id="overview" number="01" title="What is SCORE?">
            <ScoreList items={scoreOverview} />
            <h3 className="font-[Georgia,serif] text-2xl text-[#38251b]">
              Core of SCORE
            </h3>
            <p>
              The original investment case centres on energy resources:
              hydropower, coal and natural gas. Competitively priced energy was
              intended to attract energy-intensive industries and stimulate a
              wider industrial ecosystem in the corridor.
            </p>
            <h3 className="font-[Georgia,serif] text-2xl text-[#38251b]">
              Where is it located?
            </h3>
            <p>
              The source describes the corridor in Central Sarawak, with Sibu,
              Bintulu, Mukah, Sarikei and Kapit among its major urban centres.
            </p>
            <h3 className="font-[Georgia,serif] text-2xl text-[#38251b]">
              Three major growth nodes
            </h3>
            <p>
              In the original plan, investment was concentrated at three growth
              nodes to create connections and shared benefits across the central
              region:
            </p>
            <ol className="list-decimal space-y-2 pl-5 marker:font-semibold marker:text-gold-dark">
              {scoreGrowthNodes.map((node) => (
                <li key={node}>{node}</li>
              ))}
            </ol>
            <p>
              For the present corridor overview, consult{" "}
              <a
                href={scoreInvestmentsResources.recoda}
                className="font-semibold text-[#980e0d] underline underline-offset-4"
              >
                RECODA
              </a>
              , which manages SCORE and highlights Samalaju Industrial Park as
              an energy-intensive industrial hub.
            </p>
          </ScoreSection>
          <ScoreSection id="why-score" number="02" title="Why invest in SCORE?">
            <p>
              The original guide presents the following features of the corridor
              as reasons to consider an investment:
            </p>
            <ScoreList items={scoreInvestmentReasons} />
            <p>
              Availability, pricing, workforce capacity and site conditions need
              to be confirmed for the particular project.
            </p>
          </ScoreSection>
          <ScoreSection
            id="why-sarawak"
            number="03"
            title="Why investors choose Sarawak"
          >
            <ol className="divide-y divide-[#e9e0d5] border-y border-[#e9e0d5]">
              {scoreSarawakReasons.map(({ title, points }, index) => (
                <li
                  key={title}
                  className="grid gap-3 py-6 sm:grid-cols-[2.5rem_1fr] sm:gap-5"
                >
                  <span className="font-[Georgia,serif] text-2xl text-gold-dark">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="mb-3 font-[Georgia,serif] text-2xl text-[#38251b]">
                      {title}
                    </h3>
                    <ScoreList items={points} />
                  </div>
                </li>
              ))}
            </ol>
          </ScoreSection>
          <ScoreSection id="concept" number="04" title="Development concept">
            <ScoreList
              items={[
                "Private investment in priority industries, together with downstream activities that add value, is intended to drive SCORE's growth.",
                "Investment in roads, airports, ports and electricity provides the supporting foundation for sustained development within and beyond the corridor.",
              ]}
            />
          </ScoreSection>
          <ScoreSection
            id="strategies"
            number="05"
            title="Plans & strategies"
            legacy
          >
            <h3 className="font-[Georgia,serif] text-2xl text-[#38251b]">
              The five-prong development strategy
            </h3>
            <ol className="space-y-7">
              {scoreStrategies.map(({ title, description }, index) => (
                <li key={title} className="border-l-2 border-gold-border pl-5">
                  <h4 className="text-base font-semibold text-[#38251b]">
                    <span className="mr-3 text-gold-dark">{index + 1}.</span>
                    {title}
                  </h4>
                  <p className="mt-2">{description}</p>
                </li>
              ))}
            </ol>
          </ScoreSection>
          <ScoreSection
            id="phases"
            number="06"
            title="Three phases of corridor development"
            legacy
          >
            <p>
              The original development timetable links the corridor to
              successive Malaysia Plans. These are the planned phases from the
              source, rather than a statement of completion.
            </p>
            <div className="overflow-x-auto rounded-lg border border-[#e9e0d5] bg-white">
              <table className="w-full min-w-140 border-collapse text-left text-sm leading-7">
                <caption className="border-b border-gold-border bg-gold-soft px-5 py-4 text-left font-semibold text-[#38251b]">
                  Original SCORE development timetable
                </caption>
                <thead className="bg-[#faf6ef] text-[#38251b]">
                  <tr>
                    <th scope="col" className="w-1/4 px-5 py-3 font-semibold">
                      Phase & period
                    </th>
                    <th scope="col" className="px-5 py-3 font-semibold">
                      Development focus
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e9e0d5]">
                  {scorePhases.map(({ phase, period, title, plan, points }) => (
                    <tr key={phase}>
                      <th
                        scope="row"
                        className="px-5 py-5 align-top font-semibold text-[#38251b]"
                      >
                        {phase}
                        <span className="mt-1 block font-normal text-[#78685c]">
                          {period}
                        </span>
                      </th>
                      <td className="px-5 py-5">
                        <h3 className="font-semibold text-[#38251b]">
                          {title}
                        </h3>
                        <p className="mt-1 mb-3">{plan}</p>
                        <ScoreList items={points} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ScoreSection>
          <ScoreSection
            id="incentives"
            number="07"
            title="Incentives for investing in SCORE"
            legacy
          >
            <p>
              The original page lists these incentive types. Eligibility and
              availability must be reviewed under current policy for the
              proposed activity.
            </p>
            <ol className="space-y-6">
              {scoreIncentives.map(({ title, points }, index) => (
                <li key={title}>
                  <h3 className="mb-3 font-[Georgia,serif] text-2xl text-[#38251b]">
                    {index + 1}. {title}
                  </h3>
                  <ScoreList items={points} />
                </li>
              ))}
            </ol>
            <aside className="rounded-lg border-l-3 border-gold bg-gold-soft p-5">
              <p className="font-semibold text-[#38251b]">
                Current incentive guidance
              </p>
              <p className="mt-2">
                New manufacturing incentive applications from 1 March 2026 are
                assessed under MIDA&apos;s New Incentive Framework. Check the
                applicable route and conditions before relying on the original
                incentive list.
              </p>
              <a
                href={scoreInvestmentsResources.incentives}
                className="mt-3 inline-block font-semibold text-[#980e0d] underline underline-offset-4"
              >
                MIDA investment incentive guidance
              </a>
            </aside>
          </ScoreSection>
          <ScoreSection
            id="benefits"
            number="08"
            title="What are the expected benefits?"
          >
            <p>
              The original initiative anticipates benefits for the wider state
              and its communities:
            </p>
            <ScoreList items={scoreBenefits} />
          </ScoreSection>
          <ScoreSection
            id="industries"
            number="09"
            title="What are the priority industries?"
          >
            <p>
              The source identifies the following industries for the original
              corridor investment proposition:
            </p>
            <ol className="list-decimal space-y-2 pl-5 marker:font-semibold marker:text-gold-dark">
              {scorePriorityIndustries.map((industry) => (
                <li key={industry}>{industry}</li>
              ))}
            </ol>
            <p className="text-xs">
              Glass appears twice in the original list and is shown once here.
            </p>
          </ScoreSection>
          <ScoreSection
            id="private-investment"
            number="10"
            title="Attracting private investment"
          >
            <p>
              The original strategy proposes tailored investment terms to
              attract projects while preserving long-term benefits for Sarawak
              and Malaysia. It identifies the following areas:
            </p>
            <ScoreList items={scorePrivateInvestment} />
            <p>
              These describe the intended investment approach. Actual utility,
              land, immigration and tax arrangements depend on the project and
              the responsible authorities.
            </p>
          </ScoreSection>
          <ScoreInvestmentsGuidance />
        </div>
      </div>
    </div>
  );
}
