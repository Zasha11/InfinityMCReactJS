import { Image } from "../ui/image";
import { Link } from "../ui/link";
import { ArrowRight, BookOpen } from "lucide-react";
import {
  articlesForCategory,
  readingArticles,
  readingCategories,
  readingRoomHref,
} from "../../lib/reading-room";
import { ArchiveNote } from "../reading-room/archive-note";
export default function ReadingRoomPage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="flex-1 bg-[#fffdf9] text-[#38251b] [&_a:focus-visible]:outline-3 [&_a:focus-visible]:outline-offset-4 [&_a:focus-visible]:outline-gold-dark"
    >
      <section className="border-b border-gold-border bg-[linear-gradient(120deg,#fffdf9,var(--brand-gold-soft))]">
        <div className="mx-auto max-w-360 px-6 py-12 sm:px-12 sm:py-20">
          <nav aria-label="Breadcrumb" className="mb-10 text-xs text-[#78685c]">
            <ol className="flex flex-wrap items-center gap-3">
              <li>
                <Link href="/" className="hover:underline">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">Reading Room</li>
            </ol>
          </nav>
          <div className="grid items-end gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
            <div>
              <p className="mb-5 text-xs font-semibold tracking-[0.18em] text-gold-dark">
                IDEAS FOR YOUR BUSINESS JOURNEY
              </p>
              <h1 className="font-[Georgia,serif] text-5xl leading-tight tracking-tight sm:text-6xl lg:text-7xl">
                Reading Room
              </h1>
              <p className="mt-6 max-w-160 text-base leading-8 text-[#78685c]">
                A knowledge zone for business. Take a closer look at the ideas,
                people and decisions behind a growing enterprise.
              </p>
              <a
                href="#topics"
                className="mt-8 inline-flex items-center gap-5 border-b border-gold pb-2 text-sm font-semibold text-[#980e0d]"
              >
                Find a topic <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
            <aside className="border border-gold/40 bg-[#980e0d] p-8 text-[#fff6eb] sm:p-10">
              <BookOpen
                size={32}
                strokeWidth={1.25}
                className="text-gold-light"
                aria-hidden="true"
              />
              <p className="mt-6 font-[Georgia,serif] text-4xl">
                Pause. Read. Reflect.
              </p>
              <p className="mt-4 text-sm leading-7 text-[#f4ded0]">
                Browse the original Infinity collection, brought together in a
                space for thoughtful reading.
              </p>
              <p className="mt-7 border-t border-white/25 pt-5 text-xs tracking-[0.12em] text-gold-light">
                {readingArticles.length} ARTICLES · {readingCategories.length}{" "}
                TOPICS
              </p>
            </aside>
          </div>
        </div>
      </section>
      <section
        id="topics"
        aria-labelledby="reading-topics-heading"
        className="mx-auto max-w-360 scroll-mt-6 px-6 py-12 sm:px-12 sm:py-16"
      >
        <h2
          id="reading-topics-heading"
          className="font-[Georgia,serif] text-3xl sm:text-4xl"
        >
          Where would you like to begin?
        </h2>
        <p className="mt-4 max-w-180 text-sm leading-7 text-[#78685c]">
          Explore a subject, choose an article and read at your own pace.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {readingCategories.map((category) => {
            const count = articlesForCategory(category.slug).length;
            return (
              <Link
                key={category.slug}
                href={`${readingRoomHref}/${category.slug}`}
                className="group flex min-w-0 flex-col overflow-hidden rounded-lg border border-[#e9e0d5] bg-white no-underline shadow-[0_6px_22px_#805d2608] transition-shadow hover:shadow-[0_10px_32px_#805d2614]"
              >
                <div className="relative aspect-[13/8] overflow-hidden border-b border-[#e9e0d5] bg-white">
                  <Image
                    src={category.image}
                    alt=""
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="object-contain p-4"
                  />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <p className="text-xs font-semibold tracking-wider text-gold-dark">
                    {count
                      ? `${count} ${count === 1 ? "ARTICLE" : "ARTICLES"}`
                      : "NO ARTICLES YET"}
                  </p>
                  <h3 className="mt-3 font-[Georgia,serif] text-2xl group-hover:text-[#980e0d]">
                    {category.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-[#78685c]">
                    {category.description}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-[#980e0d]">
                    Explore topic <ArrowRight size={16} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
        <div className="mt-10">
          <ArchiveNote />
        </div>
      </section>
    </main>
  );
}
