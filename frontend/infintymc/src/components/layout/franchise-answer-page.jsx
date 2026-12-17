import { Link } from "../ui/link";
import {
  franchiseAnswers,
  franchiseBaseHref,
} from "../../lib/franchise-reading";
import NotFoundPage from "./not-found-page";
export default function FranchiseAnswerPage({ slug }) {
  const answer = franchiseAnswers.find((entry) => entry.slug === slug);
  if (!answer) return <NotFoundPage />;
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="flex-1 bg-[#fffdf9] text-[#38251b] [&_a:focus-visible]:outline-3 [&_a:focus-visible]:outline-gold-dark [&_a:focus-visible]:outline-offset-4"
    >
      <article className="mx-auto max-w-360 px-6 py-12 sm:px-12 sm:py-20">
        <div className="max-w-260">
          <Link
            href={franchiseBaseHref}
            className="text-sm font-semibold text-[#980e0d] underline underline-offset-4"
          >
            Back to Start a Franchise Business
          </Link>
          <p className="mt-8 font-[Georgia,serif] text-2xl text-gold-dark">
            The <span className="text-[#980e0d]">ANSWER</span> is here
          </p>
          <h1 className="mt-5 font-[Georgia,serif] text-3xl leading-tight sm:text-4xl">
            {answer.question}
          </h1>
          <div className="mt-8 space-y-6 text-base leading-8 font-semibold text-[#980e0d] italic sm:text-justify">
            <p>{answer.paragraphs[0]}</p>
            {answer.differences && (
              <ul className="list-disc space-y-6 pl-5">
                {answer.differences.map((difference) => (
                  <li key={difference}>{difference}</li>
                ))}
              </ul>
            )}
            {answer.paragraphs.slice(1).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {answer.lists?.map(({ title, items }) => (
              <section key={title}>
                <h2 className="mb-4 text-lg">{title}</h2>
                <ol className="list-decimal space-y-3 pl-6">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
              </section>
            ))}
          </div>
          <p className="mt-10 text-right text-sm leading-7 text-[#78685c] italic">
            Source: Business for Sales, Jul/Aug 2008&apos;s version, p. 13
          </p>
        </div>
      </article>
    </main>
  );
}
