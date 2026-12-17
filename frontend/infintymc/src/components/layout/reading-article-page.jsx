import { Link } from "../ui/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock } from "lucide-react";
import { ArticleBody } from "../reading-room/article-body";
import { ArchiveNote } from "../reading-room/archive-note";
import {
  articlesForCategory,
  readingArticles,
  readingCategories,
  readingArticleHref,
  readingMinutes,
  readingRoomHref,
} from "../../lib/reading-room";
import NotFoundPage from "./not-found-page";
export default function ReadingArticlePage({ categorySlug, slug }) {
  const category = readingCategories.find((item) => item.slug === categorySlug);
  const article = readingArticles.find(
    (item) => item.category === categorySlug && item.slug === slug,
  );
  if (!category || !article) return <NotFoundPage />;
  const related = articlesForCategory(categorySlug).filter(
    (item) => item.slug !== slug,
  );
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="flex-1 bg-[#fffdf9] text-[#38251b] [&_a:focus-visible]:outline-3 [&_a:focus-visible]:outline-offset-4 [&_a:focus-visible]:outline-gold-dark"
    >
      <article
        id="article-top"
        className="mx-auto max-w-300 px-6 py-12 sm:px-12 sm:py-16"
      >
        <nav
          aria-label="Breadcrumb"
          className="mb-10 text-xs leading-6 text-[#78685c]"
        >
          <ol className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <li>
              <Link href={readingRoomHref} className="hover:underline">
                Reading Room
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                href={`${readingRoomHref}/${categorySlug}`}
                className="hover:underline"
              >
                {category.title}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">{article.title}</li>
          </ol>
        </nav>
        <header className="max-w-230">
          <p className="mb-4 text-xs font-semibold tracking-[0.18em] text-gold-dark">
            {category.title} · READING ROOM ARCHIVE
          </p>
          <h1 className="font-[Georgia,serif] text-4xl leading-tight tracking-tight sm:text-5xl">
            {article.title}
          </h1>
          <p className="mt-6 text-sm leading-7 text-[#78685c]">
            {article.sourceReference}
          </p>
          <p className="mt-4 inline-flex items-center gap-2 text-xs text-gold-dark">
            <Clock size={14} aria-hidden="true" />
            {readingMinutes(article)} min read
          </p>
          <div className="mt-8">
            <ArchiveNote />
          </div>
        </header>
        <div className="mt-10 max-w-230 border-t border-[#e9e0d5] pt-10">
          <ArticleBody body={article.body} />
        </div>
        <footer className="mt-12 max-w-230 border-t border-[#e9e0d5] pt-6 text-xs leading-7 text-[#78685c]">
          <p>
            Source credits and article text have been retained from the original
            Reading Room. Historical figures and references have not been
            updated.
          </p>
          <a
            href={article.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-2 font-semibold text-[#980e0d] hover:underline"
          >
            View original archive page{" "}
            <ArrowUpRight size={14} aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </footer>
      </article>
      <nav
        aria-label="Continue reading"
        className="border-t border-[#e9e0d5] bg-gold-soft"
      >
        <div className="mx-auto max-w-300 px-6 py-10 sm:px-12">
          <h2 className="font-[Georgia,serif] text-2xl">
            More in {category.title}
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {related.map((item) => (
              <li key={item.slug}>
                <Link
                  href={readingArticleHref(item)}
                  className="inline-flex items-start gap-3 text-sm font-semibold leading-7 text-[#980e0d] hover:underline"
                >
                  <ArrowRight
                    size={16}
                    className="mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap justify-between gap-5 border-t border-gold-border pt-6 text-sm font-semibold text-[#980e0d]">
            <Link
              href={`${readingRoomHref}/${categorySlug}`}
              className="inline-flex items-center gap-2 hover:underline"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              Back to {category.title}
            </Link>
            <a href="#article-top" className="hover:underline">
              Back to top ↑
            </a>
          </div>
        </div>
      </nav>
    </main>
  );
}
