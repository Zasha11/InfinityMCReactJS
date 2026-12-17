import { Mm2hList, Mm2hSection } from "./mm2h-section";
import {
  mm2hEligibility,
  mm2hOverview,
  mm2hReasons,
} from "../../../lib/malaysia-my-second-home";
export function Mm2hAreas() {
  return (
    <>
      <Mm2hSection
        id="overview"
        number="01"
        title="Malaysia My 2nd Home (MM2H)"
      >
        <Mm2hList items={[mm2hOverview]} />
        <h3 className="font-[Georgia,serif] text-2xl text-[#38251b]">
          Eligibility
        </h3>
        <Mm2hList items={mm2hEligibility} />
      </Mm2hSection>
      <Mm2hSection
        id="why-malaysia"
        number="02"
        title="Why Malaysia is one of the countries that should be considered to living in?"
      >
        <ol className="divide-y divide-[#e9e0d5] border-y border-[#e9e0d5]">
          {mm2hReasons.map(({ title, points }, index) => (
            <li
              key={title}
              className="grid gap-3 py-6 sm:grid-cols-[2.5rem_1fr] sm:gap-5"
            >
              <span
                aria-hidden="true"
                className="font-[Georgia,serif] text-2xl text-gold-dark"
              >
                {index + 1}.
              </span>
              <div>
                <h3 className="mb-3 font-[Georgia,serif] text-2xl text-[#38251b]">
                  {title}
                </h3>
                <Mm2hList items={points} />
              </div>
            </li>
          ))}
        </ol>
      </Mm2hSection>
    </>
  );
}
