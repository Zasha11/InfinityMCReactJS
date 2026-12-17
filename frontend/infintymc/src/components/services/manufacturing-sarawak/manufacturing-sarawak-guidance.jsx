import { Link } from "../../ui/link";
import { ManufacturingSection } from "./manufacturing-section";
import { manufacturingSarawakResources } from "../../../lib/manufacturing-sarawak";
export function ManufacturingSarawakGuidance() {
  const resources = [
    [
      manufacturingSarawakResources.mintred,
      "MINTRED manufacturing permit information (eICC)",
    ],
    [
      manufacturingSarawakResources.mida,
      "MIDA approval and licensing guidance",
    ],
    [
      manufacturingSarawakResources.applications,
      "InvestMalaysia application portal",
    ],
    [manufacturingSarawakResources.environment, "NREB prescribed activities"],
  ];
  return (
    <ManufacturingSection
      id="resources"
      number="05"
      title="Current official resources"
    >
      <p>
        Use the current state and federal resources to confirm the documents,
        application sequence and approval conditions for your project.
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
        Still planning the entity behind the project?{" "}
        <Link
          href="/services/international/malaysia-company"
          className="font-semibold text-[#980e0d] underline underline-offset-4"
        >
          Explore Malaysian company registration
        </Link>
        .
      </p>
    </ManufacturingSection>
  );
}
