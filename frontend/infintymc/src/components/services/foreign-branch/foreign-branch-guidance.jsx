import { Link } from "../../ui/link";
import { ForeignBranchSection } from "./foreign-branch-section";
import { foreignBranchResources } from "../../../lib/foreign-branch";
export function ForeignBranchGuidance() {
  const resources = [
    [
      foreignBranchResources.registration,
      "SSM foreign company registration guidance (PDF)",
    ],
    [foreignBranchResources.fees, "Current SSM table of fees"],
    [
      foreignBranchResources.annualSubmissions,
      "SSM annual submission guidance",
    ],
    [
      foreignBranchResources.companiesAct,
      "Companies Act 2016 and current forms",
    ],
  ];
  return (
    <ForeignBranchSection
      id="resources"
      number="06"
      title="Current SSM resources"
    >
      <p>
        Use current official guidance to establish the registration documents,
        appointment arrangements and ongoing filing requirements for your
        foreign company.
      </p>
      <ul className="divide-y divide-[#e9e0d5] rounded-lg border border-[#e9e0d5] bg-white">
        {resources.map(([href, title]) => (
          <li key={href}>
            <a
              href={href}
              className="block px-5 py-4 font-semibold text-[#980e0d] underline underline-offset-4 hover:bg-gold-soft"
            >
              {title}
            </a>
          </li>
        ))}
      </ul>
      <p>
        Considering a local entity?{" "}
        <Link
          href="/services/international/malaysia-company"
          className="font-semibold text-[#980e0d] underline underline-offset-4"
        >
          Explore Malaysian company registration
        </Link>
        . Review any{" "}
        <Link
          href="/services/loan-licensing/business-licenses"
          className="font-semibold text-[#980e0d] underline underline-offset-4"
        >
          operational licences
        </Link>{" "}
        needed for the proposed activities and premises as well.
      </p>
    </ForeignBranchSection>
  );
}
