import { Link } from "../../ui/link";
import { ArrowLeft } from "lucide-react";
import {
  niceClasses,
  niceClassificationResources,
} from "../../../lib/nice-classification";
export function NiceClassificationContent() {
  return (
    <div className="mx-auto max-w-360 px-6 py-12 sm:px-12 sm:py-20">
      <Link
        href="/services/intellectual-property/trademark"
        className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#980e0d] underline-offset-4 hover:underline"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        Back to trademark registration
      </Link>
      <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-gold-dark">
        INTELLECTUAL PROPERTY
      </p>
      <h1 className="max-w-260 font-[Georgia,serif] text-3xl leading-tight sm:text-4xl">
        The 9th Edition of Nice International Classification
      </h1>
      <p className="mt-4 text-base leading-8 text-[#78685c]">
        Malaysian trademark classes: classification of goods and services.
      </p>

      <aside
        aria-labelledby="nice-historical-heading"
        className="mt-8 max-w-260 border-l-3 border-gold bg-gold-soft px-5 py-4 text-sm leading-7 text-[#78685c]"
      >
        <h2
          id="nice-historical-heading"
          className="font-semibold text-[#38251b]"
        >
          Historical classification reference
        </h2>
        <p className="mt-2">
          This table follows the original guide&apos;s class order and
          descriptions. The ninth edition is an older reference; use the
          classification and accepted terms applicable to your filing when
          preparing an application.
        </p>
        <p className="mt-3">
          Spelling has been corrected. The original places legal services in
          Class 42; WIPO&apos;s ninth edition places them in Class 45. That
          correction is reflected below. The historical descriptions of other
          classes are retained rather than updated to today&apos;s headings.
        </p>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 font-semibold text-[#980e0d]">
          <a
            href={niceClassificationResources.current}
            className="underline underline-offset-4"
          >
            WIPO classification guidance
          </a>
          <a
            href={niceClassificationResources.ninthEdition}
            className="underline underline-offset-4"
          >
            WIPO ninth edition (PDF)
          </a>
          <a
            href={niceClassificationResources.myipo}
            className="underline underline-offset-4"
          >
            MyIPO application guidance
          </a>
        </div>
      </aside>

      <nav
        aria-label="Classification sections"
        className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-[#980e0d]"
      >
        <a href="#nice-class-1" className="underline underline-offset-4">
          Goods: Classes 1–34
        </a>
        <a href="#nice-class-35" className="underline underline-offset-4">
          Services: Classes 35–45
        </a>
      </nav>

      <div className="mt-6 max-w-260 overflow-hidden rounded-[5px] border border-gold-border">
        <table className="w-full table-fixed border-collapse text-left text-sm leading-7 sm:text-base sm:leading-8">
          <caption className="border-b border-gold-border bg-gold-soft px-4 py-4 text-left font-semibold text-[#38251b] sm:px-6">
            Classification of goods and services — Classes 1–45
          </caption>
          <thead className="bg-[#f6f0e7] text-[#38251b]">
            <tr>
              <th scope="col" className="w-20 px-3 py-3 sm:w-28 sm:px-6">
                Class
              </th>
              <th scope="col" className="px-4 py-3 sm:px-6">
                Description
              </th>
            </tr>
          </thead>
          <tbody className="text-[#78685c]">
            {niceClasses.map(({ number, description }) => (
              <tr
                key={number}
                id={`nice-class-${number}`}
                className="scroll-mt-28 border-t border-[#e9e0d5] align-top even:bg-[#faf6ef]"
              >
                <th
                  scope="row"
                  className="px-3 py-4 font-semibold text-[#38251b] sm:px-6"
                >
                  Class {number}
                </th>
                <td className="break-words px-4 py-4 sm:px-6">{description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-6 max-w-260 text-xs leading-6 text-[#78685c]">
        Based on the original Infinity classification guide, with the correction
        identified above.
      </p>
      <Link
        href="/services/intellectual-property/trademark"
        className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#980e0d] underline-offset-4 hover:underline"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        Back to trademark registration
      </Link>
    </div>
  );
}
