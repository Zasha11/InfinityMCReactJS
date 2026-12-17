import { Link } from "../../ui/link";
import { ScoreSection } from "./score-section";
import { scoreInvestmentsResources } from "../../../lib/score-investments";
export function ScoreInvestmentsGuidance() {
  return (
    <ScoreSection id="resources" number="11" title="Current official resources">
      <p>
        Review current corridor information and the guidance relevant to your
        project before deciding on a site, applying for incentives or planning
        operations.
      </p>
      <ul className="divide-y divide-[#e9e0d5] rounded-lg border border-[#e9e0d5] bg-white">
        <li>
          <a
            href={scoreInvestmentsResources.recoda}
            className="block px-5 py-4 font-semibold text-[#980e0d] underline underline-offset-4 hover:bg-gold-soft"
          >
            RECODA: Sarawak Corridor of Renewable Energy
          </a>
        </li>
        <li>
          <a
            href={scoreInvestmentsResources.incentives}
            className="block px-5 py-4 font-semibold text-[#980e0d] underline underline-offset-4 hover:bg-gold-soft"
          >
            MIDA investment incentives
          </a>
        </li>
        <li>
          <a
            href={scoreInvestmentsResources.manufacturing}
            className="block px-5 py-4 font-semibold text-[#980e0d] underline underline-offset-4 hover:bg-gold-soft"
          >
            MIDA manufacturing forms and guidelines
          </a>
        </li>
      </ul>
      <p>
        Planning a manufacturing facility?{" "}
        <Link
          href="/services/international/manufacturing-sarawak"
          className="font-semibold text-[#980e0d] underline underline-offset-4"
        >
          Explore manufacturing in Sarawak
        </Link>{" "}
        alongside the corridor investment proposal.
      </p>
    </ScoreSection>
  );
}
