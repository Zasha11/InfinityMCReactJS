import { Image } from "../ui/image";
import { Link } from "../ui/link";
import { ArrowLeft, ArrowRight, Expand } from "lucide-react";
import {
  archiveCategories,
  newsBaseHref,
  newsEntries,
} from "../../lib/news-events";
import NotFoundPage from "./not-found-page";
export default function ArchiveEntryPage({ slug }) {
  const entry = newsEntries.find((item) => item.slug === slug);
  if (!entry) return <NotFoundPage />;
  const category = archiveCategories.find((item) => item.id === entry.category);
  const related = newsEntries
    .filter((item) => item.category === entry.category && item.slug !== slug)
    .slice(0, 3);
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="flex-1 bg-[#fffdf9] text-[#38251b] [&_a:focus-visible]:rounded-[3px] [&_a:focus-visible]:outline-3 [&_a:focus-visible]:outline-gold-dark [&_a:focus-visible]:outline-offset-4"
    >
      <article className="mx-auto max-w-360 px-6 py-12 sm:px-12 sm:py-20">
        <Link
          href={`${newsBaseHref}#${entry.category}`}
          className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-[#980e0d] underline-offset-4 hover:underline"
        >
          <ArrowLeft size={16} aria-hidden="true" /> Back to{" "}
          {category.label.toLowerCase()}
        </Link>
        <header className="max-w-260">
          <p className="mb-4 text-xs font-semibold tracking-[0.18em] text-gold-dark">
            {category.label} · ARCHIVE
          </p>
          <h1 className="font-[Georgia,serif] text-3xl leading-tight sm:text-5xl">
            {entry.title}
          </h1>
          <p className="mt-5 text-sm leading-7 text-gold-dark">
            {entry.dateLabel} · {entry.source}
          </p>
          <p className="mt-5 text-base leading-8 text-[#78685c]">
            {entry.summary}
          </p>
        </header>
        <aside
          aria-label="Archive information"
          className="mt-8 max-w-260 border-l-3 border-gold bg-gold-soft px-5 py-4 text-sm leading-7 text-[#78685c]"
        >
          This is historical material. Any offers, prices, contact details or
          course dates shown in the artwork belong to its original publication.
          For present-day enquiries,{" "}
          <Link
            href="/#location"
            className="font-semibold text-[#980e0d] underline underline-offset-4"
          >
            contact our team
          </Link>
          .
        </aside>
        <figure className="mt-10">
          <div className="flex flex-wrap items-center justify-between gap-4 border border-b-0 border-[#e9e0d5] bg-white px-5 py-4">
            <span className="text-xs text-[#78685c]">
              {entry.category === "press" && !entry.imageCaption
                ? "Archived press clipping"
                : entry.category === "events"
                  ? "Event photograph collection"
                  : "Original campaign artwork"}
            </span>
            <a
              href={entry.image.src}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#980e0d] underline-offset-4 hover:underline"
            >
              <Expand size={15} aria-hidden="true" /> Open full-size image{" "}
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
          <div className="flex justify-center border border-[#e9e0d5] bg-white p-3 sm:p-8">
            <Image
              src={entry.image}
              alt={entry.imageAlt}
              sizes="(max-width: 1439px) 90vw, 1248px"
              className="h-auto w-full"
              style={{ maxWidth: entry.image.width }}
            />
          </div>
          <figcaption className="mt-4 max-w-260 text-xs leading-6 text-[#78685c]">
            {entry.imageCaption ??
              `${entry.source} · ${entry.dateLabel}. Preserved in the Infinity archive.`}
          </figcaption>
        </figure>
        <nav
          aria-label="More from this collection"
          className="mt-14 border-t border-[#e9e0d5] pt-8"
        >
          <h2 className="font-[Georgia,serif] text-2xl">
            More from this collection
          </h2>
          <ul className="mt-6 grid gap-5 sm:grid-cols-3">
            {related.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`${newsBaseHref}/${item.slug}`}
                  className="flex h-full items-start justify-between gap-4 border border-[#e9e0d5] bg-white p-5 text-sm font-semibold leading-7 text-[#980e0d] hover:border-gold"
                >
                  {item.title}{" "}
                  <ArrowRight
                    size={16}
                    className="mt-1 shrink-0"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </article>
    </main>
  );
}
