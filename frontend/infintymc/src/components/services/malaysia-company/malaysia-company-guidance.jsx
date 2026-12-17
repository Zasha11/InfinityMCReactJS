import { Link } from "../../ui/link";
import { MalaysiaCompanySection } from "./malaysia-company-section";
import { malaysiaCompanyResources } from "../../../lib/malaysia-company";
export function MalaysiaCompanyGuidance() {
  const resources = [
    [malaysiaCompanyResources.ssm, "SSM company incorporation guidance"],
    [malaysiaCompanyResources.tax, "HASiL company tax registration"],
    [malaysiaCompanyResources.taxRates, "HASiL company tax rates"],
    [malaysiaCompanyResources.epf, "EPF employer registration"],
    [malaysiaCompanyResources.perkeso, "PERKESO ASSIST guidance"],
  ];
  return (
    <MalaysiaCompanySection
      id="resources"
      number="03"
      title="Current official guidance"
    >
      <p>
        Use current SSM guidance for the director requirements, online
        incorporation process, official charges and appointment of the company
        secretary. The original table&apos;s paper forms and authorised-capital
        fee scale relate to the earlier framework.
      </p>
      <p>
        HASiL provides current company TIN registration guidance and tax rates.
        EPF offers online employer registration for eligible SSM-registered
        companies, and PERKESO provides the ASSIST service. Confirm employer
        coverage, registration and contribution requirements for your workforce.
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
        Plan the{" "}
        <Link
          href="/services/loan-licensing/business-licenses"
          className="font-semibold text-[#980e0d] underline underline-offset-4"
        >
          business licences
        </Link>{" "}
        needed for your activities and premises alongside incorporation. You can
        also review{" "}
        <Link
          href="/services/international/doing-business-malaysia"
          className="font-semibold text-[#980e0d] underline underline-offset-4"
        >
          doing business in Malaysia
        </Link>{" "}
        for broader market-entry preparation.
      </p>
    </MalaysiaCompanySection>
  );
}
