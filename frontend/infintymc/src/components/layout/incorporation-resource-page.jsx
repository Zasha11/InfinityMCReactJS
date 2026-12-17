import { Link } from "../ui/link";
import resources from "../../lib/incorporation-resources.json";
import {
  incorporationPages,
  incorporationBaseHref as baseHref,
} from "../../lib/incorporation-pages";
import NotFoundPage from "./not-found-page";
export default function IncorporationResourcePage({ slug }) {
  const page = incorporationPages.find((entry) => entry.slug === slug);
  if (!page) return <NotFoundPage />;
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="flex-1 bg-[#fffdf9] text-[#38251b] [&_a:focus-visible]:outline-3 [&_a:focus-visible]:outline-gold-dark [&_a:focus-visible]:outline-offset-4"
    >
      <article className="mx-auto max-w-360 px-6 py-12 sm:px-12 sm:py-20">
        <div className="max-w-260">
          <Link
            href={baseHref}
            className="text-sm font-semibold text-[#980e0d] underline underline-offset-4"
          >
            Back to Incorporate Your Company
          </Link>
          <p className="mt-8 font-[Georgia,serif] text-2xl text-gold-dark">
            The <span className="text-[#980e0d]">ANSWER</span> is here
          </p>
          <h1 className="mt-5 font-[Georgia,serif] text-3xl leading-tight sm:text-4xl">
            {page.title}
          </h1>

          {slug === "business-ideas" && (
            <>
              <p className="mt-4 text-base leading-8 text-[#980e0d] italic">
                Refer detailed list from A to Z below for an inspiration.
              </p>
              <div className="mt-8 space-y-6">
                {resources.businessIdeaTables.map((columns, tableIndex) => (
                  <div
                    key={tableIndex}
                    className="grid gap-px overflow-hidden rounded-[5px] border border-gold-border bg-gold-border sm:grid-cols-3"
                  >
                    {columns.map((lines, columnIndex) => (
                      <div
                        key={columnIndex}
                        className="bg-[#faf6ef] p-5 text-sm leading-7 text-[#78685c]"
                      >
                        {lines.map((line, lineIndex) =>
                          /^[A-Z]$/.test(line) ? (
                            <h2
                              key={lineIndex}
                              className="mt-5 mb-2 text-lg font-semibold text-[#38251b] first:mt-0"
                            >
                              {line}
                            </h2>
                          ) : (
                            <p key={lineIndex}>{line}</p>
                          ),
                        )}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </>
          )}

          {slug === "incorporation-timing" && (
            <>
              <div className="mt-8 space-y-6 text-base leading-8 font-semibold text-[#980e0d] italic sm:text-justify">
                <p>
                  After your proposed &apos;company name&apos; is approved, you
                  shall be able to get the Certificate of Incoporation from
                  Registrar in three (3) days after execution of all the
                  relevant documents.
                </p>
                <p>
                  However, if it is on an urgent basis, we will be able to get
                  you a ready-made company immediately. In the event of the name
                  of shelf company is not at your preference, you may change the
                  company name later.
                </p>
                <p>
                  Please go to our{" "}
                  <Link
                    href={`${baseHref}/ready-made-companies`}
                    className="underline underline-offset-4"
                  >
                    LIST OF SHELF-COMPANY
                  </Link>{" "}
                  to choose for a company now, with your preferred name, number
                  and date of incorporation.
                </p>
              </div>
              <div className="mt-12 text-center">
                <p className="font-[Georgia,serif] text-2xl leading-9 text-gold-dark">
                  INFINITY is here to give you a helping hand on this.
                </p>
                <p className="mt-5 text-lg leading-8 font-semibold text-[#980e0d]">
                  Email your business needs to us at{" "}
                  <a
                    href="mailto:info@imconsultants.com.my"
                    className="underline underline-offset-4"
                  >
                    info@imconsultants.com.my
                  </a>
                </p>
              </div>
            </>
          )}

          {slug === "ready-made-companies" && (
            <>
              <p className="mt-4 text-base leading-8 text-gold-dark">
                *up to 15-Jul-2010
              </p>
              {resources.shelfCompanies.map(({ title, rows }) => (
                <section key={title} className="mt-10">
                  <h2 className="text-center font-[Georgia,serif] text-2xl text-gold-dark">
                    {title}
                  </h2>
                  <div className="mt-5 overflow-x-auto rounded-[5px] border border-gold-border">
                    <table className="w-full min-w-140 border-collapse text-left text-sm leading-7">
                      <caption className="sr-only">
                        {title} — ready-made companies up to 15-Jul-2010
                      </caption>
                      <thead className="bg-gold-soft">
                        <tr>
                          <th scope="col" className="px-4 py-3">
                            Ref No.
                          </th>
                          <th scope="col" className="px-4 py-3">
                            Company Name
                          </th>
                          <th scope="col" className="px-4 py-3">
                            Date of Incorporation
                          </th>
                        </tr>
                      </thead>
                      <tbody className="text-[#78685c]">
                        {rows.map(({ reference, name, date }) => (
                          <tr
                            key={reference}
                            className="border-t border-[#e9e0d5] even:bg-[#faf6ef]"
                          >
                            <th scope="row" className="px-4 py-3 font-normal">
                              {reference}
                            </th>
                            <td className="px-4 py-3">{name}</td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              {date}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="mt-3 text-right text-sm leading-7">
                    R <span className="text-[#980e0d]">Reserved</span>
                  </p>
                </section>
              ))}
            </>
          )}
        </div>
      </article>
    </main>
  );
}
