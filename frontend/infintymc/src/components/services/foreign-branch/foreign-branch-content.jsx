import { ForeignBranchGuidance } from "./foreign-branch-guidance";
import {
  ForeignBranchList,
  ForeignBranchSection,
} from "./foreign-branch-section";
import {
  foreignBranchCertification,
  foreignBranchContents,
  foreignBranchGuidelines,
  foreignBranchLegacyFees,
  foreignBranchObligations,
  foreignBranchParticulars,
  foreignBranchRegistrationDocuments,
  foreignBranchResources,
  foreignBranchTranslation,
} from "../../../lib/foreign-branch";
export function ForeignBranchContent() {
  return (
    <div className="mx-auto max-w-360 px-6 py-12 sm:px-12 sm:py-20">
      <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-gold-dark">
        INTERNATIONAL SERVICES
      </p>
      <h1 className="font-[Georgia,serif] text-3xl leading-tight sm:text-4xl">
        Register a Foreign Branch
      </h1>
      <p className="mt-4 text-base leading-8 text-[#78685c]">
        Expand your business into Malaysia.
      </p>
      <p className="mt-5 max-w-260 border-l-3 border-gold pl-4 text-sm leading-7 text-[#78685c]">
        This guide follows the original foreign branch registration page. Its
        Companies Act 1965 forms, fee schedule and filing deadlines are retained
        as legacy references. Use current SSM requirements for an application or
        ongoing compliance.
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
            {foreignBranchContents.map(([id, title], index) => (
              <li key={id}>
                <a
                  href={`#branch-${id}`}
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
          <ForeignBranchSection
            id="overview"
            number="01"
            title="Registering a foreign company in Malaysia"
          >
            <p>
              An overseas company planning to do business in Malaysia may
              consider incorporating a local company or registering the existing
              foreign company. Review the proposed activities and structure
              before choosing the route.
            </p>
            <p>
              The original page describes a foreign company as an
              overseas-incorporated company, corporation, society, association
              or other body that can sue or be sued under the law of its place
              of origin.
            </p>
            <p>
              Current SSM registration guidance covers foreign companies under
              section 562 of the Companies Act 2016. The original procedures
              below refer to the earlier framework.
            </p>
          </ForeignBranchSection>
          <ForeignBranchSection
            id="guidelines"
            number="02"
            title="Registration guidelines"
            legacy
          >
            <ol className="list-decimal space-y-3 pl-5 marker:font-semibold marker:text-gold-dark">
              {foreignBranchGuidelines.map((item) => (
                <li key={item}>{item}</li>
              ))}
              <li>
                After name approval, the original page calls for submission of
                the registration documents within three months of their
                certification.
              </li>
            </ol>
            <h3 className="font-[Georgia,serif] text-2xl text-[#38251b]">
              Documents for registration
            </h3>
            <ForeignBranchList items={foreignBranchRegistrationDocuments} />
            <h3 className="font-[Georgia,serif] text-2xl text-[#38251b]">
              Certification of copies
            </h3>
            <p>
              The original guide identifies the following certifiers for the
              relevant overseas company documents:
            </p>
            <ForeignBranchList items={foreignBranchCertification} />
            <h3 className="font-[Georgia,serif] text-2xl text-[#38251b]">
              Translation of overseas documents
            </h3>
            <p>
              Where the documents are not in English or Bahasa Malaysia, the
              source calls for translations with the following certification or
              authorisation arrangements:
            </p>
            <ForeignBranchList items={foreignBranchTranslation} />
            <a
              href={foreignBranchResources.registration}
              className="inline-block font-semibold text-[#980e0d] underline underline-offset-4"
            >
              Confirm current SSM documents and certification requirements (PDF)
            </a>
          </ForeignBranchSection>
          <ForeignBranchSection
            id="fees"
            number="03"
            title="Registration fees"
            legacy
          >
            <p>
              The original schedule bases registration fees on the authorised
              share capital of the foreign company. These historical charges are
              not the current SSM fee schedule.
            </p>
            <div className="overflow-x-auto rounded-lg border border-[#e9e0d5] bg-white">
              <table className="w-full min-w-110 border-collapse text-left text-sm leading-7">
                <caption className="border-b border-gold-border bg-gold-soft px-5 py-4 text-left font-semibold text-[#38251b]">
                  Legacy registration fee schedule
                </caption>
                <thead className="bg-[#faf6ef] text-[#38251b]">
                  <tr>
                    <th scope="col" className="px-5 py-3 font-semibold">
                      Authorised share capital (RM)
                    </th>
                    <th scope="col" className="px-5 py-3 font-semibold">
                      Fee (RM)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e9e0d5]">
                  {foreignBranchLegacyFees.map(({ capital, fee }) => (
                    <tr key={capital}>
                      <th
                        scope="row"
                        className="px-5 py-4 font-medium text-[#38251b]"
                      >
                        {capital}
                      </th>
                      <td className="px-5 py-4">{fee}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              The RM25,000,001-50,000,000 row is malformed in the source; no fee
              has been inferred for it.
            </p>
            <ForeignBranchList
              items={[
                "The original guide requires nominal share capital to be converted to Malaysian ringgit at the prevailing exchange rate.",
                "For a foreign company without prescribed share capital, the legacy page gives a flat fee of RM1,000.",
              ]}
            />
            <a
              href={foreignBranchResources.fees}
              className="inline-block font-semibold text-[#980e0d] underline underline-offset-4"
            >
              View the current SSM table of fees
            </a>
          </ForeignBranchSection>
          <ForeignBranchSection
            id="particulars"
            number="04"
            title="Further information on the foreign company"
            legacy
          >
            <p>
              The source asks for the following particulars, certified by a
              director or secretary of the foreign company:
            </p>
            <ol className="list-decimal space-y-2 pl-5 marker:font-semibold marker:text-gold-dark">
              {foreignBranchParticulars.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
            <p>
              The original page states that a certificate in legacy Form 83
              would be issued within one or two weeks after submission of the
              prescribed documents. Confirm the current registration output,
              certificate arrangements and processing expectations with SSM.
            </p>
          </ForeignBranchSection>
          <ForeignBranchSection
            id="obligations"
            number="05"
            title="Obligations of a foreign company"
            legacy
          >
            <p>
              The following nine areas follow the original Companies Act 1965
              summary. Confirm the applicable forms, duties and deadlines under
              the Companies Act 2016 and current SSM requirements.
            </p>
            <ol className="divide-y divide-[#e9e0d5] border-y border-[#e9e0d5]">
              {foreignBranchObligations.map(({ title, points }, index) => (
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
                    <ForeignBranchList items={points} />
                  </div>
                </li>
              ))}
            </ol>
          </ForeignBranchSection>
          <ForeignBranchGuidance />
        </div>
      </div>
    </div>
  );
}
