import { Image } from "../ui/image";
import { Link } from "../ui/link";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { ArchiveNote } from "../reading-room/archive-note";
import {
  articlesForCategory,
  readingCategories,
  readingArticleHref,
  readingMinutes,
  readingRoomHref,
} from "../../lib/reading-room";
import NotFoundPage from "./not-found-page";
export default function ReadingCategoryPage({ slug }) {
  const category = readingCategories.find((item) => item.slug === slug);
  if (!category) return <NotFoundPage />;
  const articles = articlesForCategory(slug);
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="flex-1 bg-[#fffdf9] text-[#38251b] [&_a:focus-visible]:outline-3 [&_a:focus-visible]:outline-offset-4 [&_a:focus-visible]:outline-gold-dark"
    >
      <section className="border-b border-gold-border bg-gold-soft">
        <div className="mx-auto grid max-w-360 items-center gap-8 px-6 py-12 sm:px-12 sm:py-16 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
          <div>
            <Link
              href={readingRoomHref}
              className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#980e0d] hover:underline"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              Back to Reading Room
            </Link>
            <p className="mb-4 text-xs font-semibold tracking-[0.18em] text-gold-dark">
              READING ROOM · {articles.length}{" "}
              {articles.length === 1 ? "ARTICLE" : "ARTICLES"}
            </p>
            <h1 className="font-[Georgia,serif] text-4xl leading-tight sm:text-5xl lg:text-6xl">
              {category.title}
            </h1>
            <p className="mt-5 max-w-180 text-base leading-8 text-[#78685c]">
              {category.description}
            </p>
          </div>
          <Image
            src={category.image}
            alt=""
            sizes="(max-width: 1023px) 80vw, 400px"
            className="mx-auto h-auto w-full max-w-90 rounded-lg border border-gold-border bg-white"
          />
        </div>
      </section>
      <div className="mx-auto max-w-360 px-6 py-12 sm:px-12 sm:py-16">
        <h2 className="font-[Georgia,serif] text-3xl">
          {articles.length
            ? "In this collection"
            : "A space for future stories"}
        </h2>
        {articles.length ? (
          <ol className="mt-8 grid list-none gap-5 p-0 lg:grid-cols-2">
            {articles.map((article, index) => (
              <li key={article.slug}>
                <Link
                  href={readingArticleHref(article)}
                  className="group flex h-full gap-5 rounded-lg border border-[#e9e0d5] border-t-3 border-t-gold bg-white p-6 no-underline transition-shadow hover:shadow-lg sm:p-8"
                >
                  <span
                    aria-hidden="true"
                    className="mt-1 text-xs tabular-nums text-gold-dark"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-[Georgia,serif] text-2xl leading-snug group-hover:text-[#980e0d]">
                      {article.title}
                    </h3>
                    <p className="mt-4 text-xs leading-6 text-[#78685c]">
                      {article.sourceReference}
                    </p>
                    <p className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs text-gold-dark">
                      <span className="inline-flex items-center gap-2">
                        <Clock size={14} aria-hidden="true" />
                        {readingMinutes(article)} min read
                      </span>
                      <span className="inline-flex items-center gap-2 font-semibold text-[#980e0d]">
                        Read article <ArrowRight size={14} aria-hidden="true" />
                      </span>
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ol>
        ) : (
          <div className="mt-8 max-w-200 rounded-lg border border-[#e9e0d5] bg-white p-8">
            <p className="text-base leading-8 text-[#78685c]">
              There are no articles in the original Latest Business News
              collection. In the meantime, discover the ideas and perspectives
              in our other Reading Room topics.
            </p>
            <Link
              href={readingRoomHref}
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#980e0d] hover:underline"
            >
              Browse all topics <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        )}
        <div className="mt-10">
          <ArchiveNote />
        </div>
        <nav
          aria-label="Other Reading Room topics"
          className="mt-12 border-t border-[#e9e0d5] pt-8"
        >
          <h2 className="font-[Georgia,serif] text-2xl">
            Explore another topic
          </h2>
          <ul className="mt-5 flex flex-wrap gap-x-7 gap-y-4">
            {readingCategories
              .filter((item) => item.slug !== slug)
              .map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`${readingRoomHref}/${item.slug}`}
                    className="text-sm font-semibold text-[#980e0d] hover:underline"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
          </ul>
        </nav>
      </div>
    </main>
  );
}
