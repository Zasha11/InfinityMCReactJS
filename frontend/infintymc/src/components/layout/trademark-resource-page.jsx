import { Link } from "../ui/link";
import { ArrowLeft } from "lucide-react";
import { ReadingSections } from "../services/trademark/reading-sections";
import {
  trademarkBaseHref,
  trademarkResourcePages,
} from "../../lib/trademark-reading";
import NotFoundPage from "./not-found-page";
export default function TrademarkResourcePage({ slug }) {
  const answer = trademarkResourcePages.find((entry) => entry.slug === slug);
  if (!answer) return <NotFoundPage />;
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="flex-1 bg-[#fffdf9] text-[#38251b] [&_a:focus-visible]:rounded-[3px] [&_a:focus-visible]:outline-3 [&_a:focus-visible]:outline-gold-dark [&_a:focus-visible]:outline-offset-4"
    >
      <article className="mx-auto max-w-360 px-6 py-12 sm:px-12 sm:py-20">
        <Link
          href={trademarkBaseHref}
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#980e0d] underline-offset-4 hover:underline"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Back to trademark registration
        </Link>
        <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-gold-dark">
          INTELLECTUAL PROPERTY
        </p>
        <h1 className="max-w-260 font-[Georgia,serif] text-3xl leading-tight sm:text-4xl">
          {answer.question}
        </h1>
        <div className="mt-8 max-w-260 space-y-6 text-base leading-8 text-[#78685c]">
          <ReadingSections sections={answer.sections} />
        </div>
      </article>
    </main>
  );
}
