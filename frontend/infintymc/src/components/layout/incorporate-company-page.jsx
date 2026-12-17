import { Link } from "../ui/link";
export default function IncorporateCompanyPage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="flex-1 bg-[#fffdf9] text-[#38251b] [&_:is(a,summary):focus-visible]:rounded-[3px] [&_:is(a,summary):focus-visible]:outline-3 [&_:is(a,summary):focus-visible]:outline-gold-dark [&_:is(a,summary):focus-visible]:outline-offset-4"
    >
      <article className="mx-auto max-w-360 px-6 py-12 sm:px-12 sm:py-20">
        <div className="max-w-260">
          <h1 className="font-[Georgia,serif] text-3xl leading-tight sm:text-4xl">
            Incorporate Your Company
          </h1>
          <h2 className="mt-3 text-lg font-semibold text-[#78685c] sm:text-xl">
            First door to world of opportunities
          </h2>

          <div className="mt-8 space-y-6 text-base leading-8 text-[#78685c] sm:text-justify">
            <p>
              There are more than an option for the type of business entity, if
              you decided to embark on any particular business. In Malaysia, a
              business usually can be operated in either of three (3) forms:
            </p>
            <ol className="list-decimal space-y-2 pl-6">
              <li>
                Sole Proprietorship{" "}
                <em>
                  (for this option please refer to{" "}
                  <Link
                    href="/services/corporate-secretarial/register-business"
                    className="text-[#980e0d] underline underline-offset-4"
                  >
                    Register Yours Business
                  </Link>
                  )
                </em>
              </li>
              <li>
                Partnership{" "}
                <em>
                  (for this option please refer to{" "}
                  <Link
                    href="/services/corporate-secretarial/register-business"
                    className="text-[#980e0d] underline underline-offset-4"
                  >
                    Register Yours Business
                  </Link>
                  )
                </em>
              </li>
              <li className="font-semibold text-[#980e0d]">Limited Company</li>
            </ol>

            <section
              aria-labelledby="company-shares-heading"
              className="space-y-6"
            >
              <h2
                id="company-shares-heading"
                className="font-semibold text-[#38251b]"
              >
                A COMPANY LIMITED BY SHARES (PRIVATE LIMITED COMPANY - Sendirian
                Berhad)
              </h2>
              <p>
                This is one the most common limited companies. The liability of
                a member&apos;s contribution to the company&apos;s assets is
                limited to the amount specified (fully paid-up). In the event of
                company becomes insolvent, or falls into liquidation, the
                members are not required to make any further contribution to
                discharge its debts.
              </p>
              <p>
                In other words, shareholder&apos;s personal assets would not be
                implicated to the company debts unless a personal guarantee had
                been given by the shareholder.
              </p>
              <p>
                A Private Limited Company (Sendirian Berhad) will not allow the
                shares to be transferred to general public while a Public
                Limited Company (Berhad) whose shares are freely transferable,
                and may be offered to the public for subscription. The company
                may apply to the Stock Exchange for permission for its shares to
                be listed, thus providing an effective market for such shares.
              </p>
            </section>

            <section aria-labelledby="company-advantages-heading">
              <h2
                id="company-advantages-heading"
                className="font-semibold text-[#38251b]"
              >
                Advantages of Limited Company
              </h2>
              <ul className="mt-4 list-disc space-y-3 pl-6 marker:text-gold-dark">
                <li>
                  Shareholders are not liable for the company debts beyond the
                  amount of share capital that they had subscribed, on
                  conditions there has been no deceit, fault or other
                  malpractice
                </li>
                <li>
                  Company ownership transfer is easy, either wholly or
                  partially. No restriction on the Increase of share capital
                  through the issue of new shares to new investors
                </li>
                <li>
                  No need to dissolve the company in the event of deaths or any
                  changes of the shareholders or directors
                </li>
              </ul>
            </section>

            <section aria-labelledby="company-disadvantages-heading">
              <h2
                id="company-disadvantages-heading"
                className="font-semibold text-[#38251b]"
              >
                Disadvantages of Limited Company
              </h2>
              <ul className="mt-4 list-disc space-y-3 pl-6 marker:text-gold-dark">
                <li>
                  Public have rights to access to the financial affairs of the
                  company
                </li>
                <li>
                  Company has to comply with the requirements of the Company
                  Acts, 1965
                </li>
                <li>
                  Company has to appoint Auditor to verify and report its
                  financial statements every year
                </li>
                <li>
                  Company must have at least one Company Secretary to take
                  charge of its statutory returns as well as board and
                  shareholder&apos;s meeting
                </li>
                <li>
                  Cost of forming Limited Company is higher. This includes the
                  cost of stamp duty and registration fee of authorised share
                  capital, the cost of formation expenses such as professional
                  fees, filing fees, printing of memorandum and articles of
                  association, share certificates, common seal, etc
                </li>
                <li>
                  Annual costs for professional fees to Auditor, tax Agent and
                  Company Secretary
                </li>
              </ul>
            </section>

            <p className="font-semibold italic">
              Other types of limited company :
            </p>
            <section aria-labelledby="company-guarantee-heading">
              <h2
                id="company-guarantee-heading"
                className="font-semibold text-[#38251b]"
              >
                A COMPANY LIMITED BY GUARANTEE
              </h2>
              <p className="mt-4">
                Such companies are invariably non profit-making concerns. They
                include professional bodies, trade societies, clubs, etc. The
                member&apos;s&apos; liabilities will be restricted to the amount
                each agrees to contribute to the assets of the company on
                winding-up. This amount is usually specified in its memorandum
                of association, which forms part of a company&apos;s
                constitution. In the event of company wound up, each member of
                that time may be required to contribute up to the amount of the
                guarantee towards payment of the debts incurred while he was a
                member. Past members are liable only if the present member
                default.
              </p>
            </section>
            <section aria-labelledby="company-unlimited-heading">
              <h2
                id="company-unlimited-heading"
                className="font-semibold text-[#38251b]"
              >
                UNLIMITED COMPANY
              </h2>
              <p className="mt-4">
                The member&apos;s liabilities are no limit. Such undertakings do
                not materially differ from partnerships or individual traders. A
                past member is liable only if he ceases to be a member within
                one year of the winding-up. Unlimited companies must have
                specail articles of association and are free to return captial
                to their members.
              </p>
            </section>
          </div>

          <p className="mt-12 text-base leading-8 font-semibold italic">
            We welcome you becoming our client in Corporate Secretarial Division
            for a huge success.
          </p>
          <section
            aria-labelledby="incorporation-reading-heading"
            className="mt-12 border-t border-gold-border pt-8"
          >
            <h2
              id="incorporation-reading-heading"
              className="font-[Georgia,serif] text-3xl"
            >
              <span className="text-[#78685c]">NOT</span>
              <span className="text-[#980e0d]">SURE</span>
              <span className="ml-3 inline-block text-sm font-normal text-gold-dark">
                click for an answer
              </span>
            </h2>
            <div className="mt-8 space-y-5 text-base leading-8 font-semibold text-[#78685c]">
              <p>
                What{" "}
                <Link
                  href="/services/corporate-secretarial/incorporate-company/business-ideas"
                  className="text-[#980e0d] underline underline-offset-4"
                >
                  kind of business suits me?
                </Link>
              </p>
              <p>
                How{" "}
                <Link
                  href="/services/corporate-secretarial/incorporate-company/incorporation-timing"
                  className="text-[#980e0d] underline underline-offset-4"
                >
                  fast I can get the company incorporated?
                </Link>
              </p>
              <p className="italic">
                <Link
                  href="/services/corporate-secretarial/incorporate-company/ready-made-companies"
                  className="text-[#980e0d] underline underline-offset-4"
                >
                  Click here for a List of Ready-Made Company
                </Link>
              </p>
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}
