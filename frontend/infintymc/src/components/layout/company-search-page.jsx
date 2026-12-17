export default function CompanySearchPage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="flex-1 bg-[#fffdf9] text-[#38251b] [&_:is(a,summary):focus-visible]:rounded-[3px] [&_:is(a,summary):focus-visible]:outline-3 [&_:is(a,summary):focus-visible]:outline-gold-dark [&_:is(a,summary):focus-visible]:outline-offset-4"
    >
      <article className="mx-auto max-w-360 px-6 py-12 sm:px-12 sm:py-20">
        <div className="max-w-260">
          <h1 className="font-[Georgia,serif] text-3xl leading-tight sm:text-4xl">
            Search other Company
          </h1>
          <h2 className="mt-3 text-lg font-semibold text-[#78685c] sm:text-xl">
            Precaution against business fraud
          </h2>

          <div className="mt-8 space-y-6 text-base leading-8 text-[#78685c] sm:text-justify">
            <p>
              How do you justify the corporate creditability of your business
              associate, supplier, or customer? Who are the owners, directors
              and shareholders of the company? What is the status quo of their
              current assets and liabilities? Before you accepting them to
              become your business partner, learn more about their background or
              find out the facts to match with what they declared to you.
              Precaution is better than cure.
            </p>
            <p>
              For any organisation whether it is a business entity or limited
              company, you can search and purchase the company information
              through us. We have been providing our professional company search
              service for over 5 years. Offering a simple and highly effective
              service we aim to provide consistent quality and speed of service
              to clients worldwide.
            </p>
            <p>
              With our Company Search Report comprising the latest information
              (whether on its company particulars or financial performance), it
              plays an important role in your decision-making process.
            </p>
          </div>

          <p className="mt-12 text-base leading-8 font-semibold italic">
            We provide a convenience by delivering the report direct to your
            desktop.
          </p>
        </div>
      </article>
    </main>
  );
}
