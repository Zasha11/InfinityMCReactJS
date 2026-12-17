import { Link } from "../ui/link";
import {
  franchiseAnswers,
  franchiseBaseHref,
} from "../../lib/franchise-reading";
export default function FranchiseBusinessPage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="flex-1 bg-[#fffdf9] text-[#38251b] [&_:is(a,summary):focus-visible]:rounded-[3px] [&_:is(a,summary):focus-visible]:outline-3 [&_:is(a,summary):focus-visible]:outline-gold-dark [&_:is(a,summary):focus-visible]:outline-offset-4"
    >
      <article className="mx-auto max-w-360 px-6 py-12 sm:px-12 sm:py-20">
        <div className="max-w-260">
          <h1 className="font-[Georgia,serif] text-3xl leading-tight sm:text-4xl">
            Start a Franchise Business
          </h1>
          <h2 className="mt-3 text-lg font-semibold text-[#78685c] sm:text-xl">
            Low risk business as a proven success system
          </h2>

          <div className="mt-8 space-y-6 text-base leading-8 text-[#78685c] sm:text-justify">
            <p>
              Franchising is one of the fastest and successful method for
              business expansion and market penetration today, tomorrow and in
              future. Malaysia may be considered is still in its early stages.
              However, our strong government support has now boosted the growth
              of the industry and home grown franchisors are now venturing
              internationally. The government has targeted the establishment of
              50 new home grown franchisor and 1000 new franchisee by 2010 as
              part of the 9th Malaysia plan.
            </p>
            <p>
              Franchise is not a distributorship or dealership. All franchise
              appointments are for a fixed period of time. The appointed
              franchisees are given the exclusive right to use of the
              franchisor’s Intellectual Property like the trade name and trade
              mark, systems or knowhow to operate the business in a specific
              territory only for a specific period of time, normally ranging
              from three to ten years. Unless the franchisee has seriously
              failed to meet its obligations, most franchisors will renew the
              agreement when it has expired. All franchise businesses in
              Malaysia are governed by the Franchise Act, 1988.
            </p>
            <p>
              People may start their business on their own, why should they pay
              for a franchise? The answer is buying a franchise considered an
              easier way for one to becoming an entrepreneur. That is why
              Malaysia Government established many agencies to help accelerate
              the industry by building up its entrepreneurship.
            </p>
            <p>
              We encourage the fresh graduates who aspired to be entrepreneur to
              take up a franchise rather than start-up their own business from
              the scratch. It is simply because of the minimal risk. A franchise
              provides an immediate proven business model that is viable,
              profitable. A brand built by the franchisor is instantly
              recognizable. All kind of supports in managerial, operational,
              marketing, staffing, problem-solving capabilities, financing etc
              from franchisor are an assurance to sustain a successful business.
            </p>
          </div>

          <p className="mt-6 text-base leading-8 text-[#78685c]">
            Link here for FRANCHISE DIRECTORY in Malaysia (for more please
            contact us):
          </p>
          <a
            href="http://www.mfa.org.my/?franchise-directory:beauty-and-health"
            className="inline-block text-base leading-8 text-[#980e0d] underline underline-offset-4"
          >
            http://www.mfa.org.my
          </a>

          <p className="mt-12 text-base leading-8 font-semibold italic">
            We provide advisory and assistance in getting your choosen Franchise
            Business.
          </p>

          <section
            aria-labelledby="franchise-reading-heading"
            className="mt-12 border-t border-gold-border pt-8"
          >
            <h2
              id="franchise-reading-heading"
              className="font-[Georgia,serif] text-3xl"
            >
              <span className="text-[#78685c]">NOT</span>
              <span className="text-[#980e0d]">SURE</span>
              <span className="ml-3 inline-block text-sm font-normal text-gold-dark">
                click for an answer
              </span>
            </h2>
            <ul className="mt-8 space-y-5 text-base leading-8 font-semibold text-[#78685c]">
              {franchiseAnswers.map(({ slug, question, prefix, linkLabel }) => (
                <li key={slug}>
                  {prefix}{" "}
                  <Link
                    href={`${franchiseBaseHref}/${slug}`}
                    aria-label={question}
                    className="text-[#980e0d] underline underline-offset-4"
                  >
                    {linkLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </article>
    </main>
  );
}
