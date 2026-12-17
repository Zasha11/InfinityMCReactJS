import { Image } from "../ui/image";
import { Link } from "../ui/link";
import { ArrowDown, ArrowRight, Newspaper } from "lucide-react";
import {
  archiveCategories,
  featuredNews,
  newsBaseHref,
  newsEntries,
} from "../../lib/news-events";
export default function NewsEventsPage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="flex-1 bg-[#fffdf9] text-[#38251b] [&_a:focus-visible]:rounded-[3px] [&_a:focus-visible]:outline-3 [&_a:focus-visible]:outline-gold-dark [&_a:focus-visible]:outline-offset-4"
    >
      <section className="border-b border-gold-border bg-[linear-gradient(120deg,#fffdf9,var(--brand-gold-soft))]">
        <div className="mx-auto max-w-360 px-6 py-12 sm:px-12 sm:py-20">
          <nav aria-label="Breadcrumb" className="mb-12 text-xs text-[#78685c]">
            <ol className="flex flex-wrap gap-3">
              <li>
                <Link href="/" className="hover:text-[#980e0d]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">News &amp; events</li>
            </ol>
          </nav>
          <div className="grid items-end gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
            <div>
              <p className="mb-5 text-xs font-semibold tracking-[0.18em] text-gold-dark">
                THE INFINITY ARCHIVE
              </p>
              <h1 className="font-[Georgia,serif] text-5xl leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
                Stories, connections.
                <br />
                <span className="text-[#980e0d]">Milestones together.</span>
              </h1>
              <p className="mt-7 max-w-150 text-base leading-8 text-[#78685c]">
                News &amp; events from our journey: in the press, out in the
                business community, and behind the scenes with our team.
              </p>
              <a
                href="#press"
                className="mt-8 inline-flex items-center gap-5 border-b border-gold pb-2 text-sm font-semibold text-[#980e0d]"
              >
                Explore the archive <ArrowDown size={16} aria-hidden="true" />
              </a>
            </div>
            <aside className="border border-gold/40 bg-[#980e0d] p-8 text-[#fff6eb] sm:p-10">
              <Newspaper
                size={32}
                strokeWidth={1.25}
                className="text-gold-light"
                aria-hidden="true"
              />
              <p className="mt-6 font-[Georgia,serif] text-4xl">2006–2013</p>
              <p className="mt-4 text-sm leading-7 text-[#f4ded0]">
                A collection of press clippings, original campaign artwork and
                event photographs. Past promotions, prices and course details
                are preserved as historical material.
              </p>
              <p className="mt-7 border-t border-white/25 pt-5 text-xs tracking-[0.12em] text-gold-light">
                {newsEntries.length + 1} MOMENTS FROM OUR HISTORY
              </p>
            </aside>
          </div>
        </div>
      </section>

      <nav
        aria-label="Archive sections"
        className="border-b border-[#e9e0d5] bg-white"
      >
        <div className="mx-auto flex max-w-360 flex-wrap gap-x-8 gap-y-4 px-6 py-6 sm:px-12 lg:gap-12">
          {archiveCategories.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className="inline-flex items-center gap-3 text-sm font-semibold text-[#76532e] underline-offset-4 hover:text-[#980e0d] hover:underline"
            >
              {label}
              <span className="rounded-full bg-gold-soft px-2.5 py-1 text-xs tabular-nums text-gold-dark">
                {newsEntries.filter((entry) => entry.category === id).length +
                  (id === "events" ? 1 : 0)}
              </span>
            </a>
          ))}
        </div>
      </nav>

      <div className="mx-auto max-w-360 px-6 sm:px-12">
        <section
          aria-labelledby="featured-heading"
          className="grid gap-8 py-12 sm:py-16 lg:grid-cols-2 lg:items-center lg:gap-14"
        >
          <Link
            href={`${newsBaseHref}/${featuredNews.slug}`}
            className="group block border border-[#e9e0d5] bg-white p-4 sm:p-6"
            aria-label={`View press clipping: ${featuredNews.title}`}
          >
            <div className="relative aspect-[4/3]">
              <Image
                src={featuredNews.image}
                alt={featuredNews.imageAlt}
                fill
                sizes="(max-width: 1023px) 90vw, 45vw"
                className="object-contain transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none"
              />
            </div>
          </Link>
          <div>
            <p className="mb-4 text-xs font-semibold tracking-[0.18em] text-gold-dark">
              FROM THE PRESS ARCHIVE
            </p>
            <p className="mb-5 text-xs text-[#78685c]">
              {featuredNews.dateLabel} · {featuredNews.source}
            </p>
            <h2
              id="featured-heading"
              className="font-[Georgia,serif] text-3xl leading-tight sm:text-4xl"
            >
              {featuredNews.title}
            </h2>
            <p className="mt-5 text-base leading-8 text-[#78685c]">
              {featuredNews.summary}
            </p>
            <Link
              href={`${newsBaseHref}/${featuredNews.slug}`}
              className="mt-7 inline-flex items-center gap-4 text-sm font-semibold text-[#980e0d] underline-offset-4 hover:underline"
            >
              View the press clipping{" "}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </section>

        {archiveCategories.map(({ id, label, description, detail }) => (
          <section
            key={id}
            id={id}
            aria-labelledby={`${id}-heading`}
            className="scroll-mt-8 border-t border-[#e9e0d5] py-12 sm:py-16"
          >
            <div className="mb-9 grid gap-4 lg:grid-cols-2 lg:items-end lg:gap-14">
              <div>
                <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-gold-dark">
                  {label}
                </p>
                <h2
                  id={`${id}-heading`}
                  className="font-[Georgia,serif] text-3xl leading-tight sm:text-4xl"
                >
                  {description}
                </h2>
              </div>
              <p className="max-w-150 text-sm leading-7 text-[#78685c]">
                {detail}
              </p>
            </div>
            {id === "events" && (
              <figure className="mb-10 grid overflow-hidden border border-[#e9e0d5] bg-white lg:grid-cols-[1.4fr_1fr]">
                <video
                  controls
                  muted
                  playsInline
                  preload="metadata"
                  aria-label="Archived video: events and activities in 2010"
                  className="aspect-video w-full bg-[#2e1c19] object-contain"
                >
                  <source
                    src="/media/news-events/activities-2010.mp4"
                    type="video/mp4"
                  />
                  Your browser does not support this video.{" "}
                  <a href="/media/news-events/activities-2010.mp4">
                    Download the 2010 activities video
                  </a>
                  .
                </video>
                <figcaption className="self-center p-6 sm:p-8">
                  <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-gold-dark">
                    2010 · ON FILM
                  </p>
                  <h3 className="font-[Georgia,serif] text-2xl leading-snug">
                    A year of shared moments.
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-[#78685c]">
                    A video collection of events and activities from 2010,
                    preserved alongside our event photographs.
                  </p>
                </figcaption>
              </figure>
            )}
            {id === "press" ? (
              <ul className="divide-y divide-[#e9e0d5] border-y border-[#e9e0d5]">
                {newsEntries
                  .filter((entry) => entry.category === id)
                  .map((entry) => (
                    <li key={entry.slug}>
                      <Link
                        href={`${newsBaseHref}/${entry.slug}`}
                        className="group grid items-start gap-3 py-6 sm:grid-cols-[9rem_1fr_auto] sm:gap-7"
                      >
                        <span className="text-xs leading-7 text-[#78685c]">
                          {entry.dateLabel}
                        </span>
                        <div>
                          <h3 className="font-[Georgia,serif] text-xl leading-snug group-hover:text-[#980e0d]">
                            {entry.title}
                          </h3>
                          <p className="mt-2 text-xs leading-6 text-[#78685c]">
                            {entry.source}
                          </p>
                        </div>
                        <ArrowRight
                          size={20}
                          className="mt-1 hidden text-gold-dark sm:block"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
              </ul>
            ) : (
              <ul
                className={`grid gap-6 ${id === "campaigns" ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-3"}`}
              >
                {newsEntries
                  .filter((entry) => entry.category === id)
                  .map((entry) => (
                    <li key={entry.slug}>
                      <Link
                        href={`${newsBaseHref}/${entry.slug}`}
                        className="group flex h-full flex-col border border-[#e9e0d5] bg-white transition-colors hover:border-gold motion-reduce:transition-none"
                      >
                        <div
                          className={`relative m-4 bg-[#faf6ef] ${id === "campaigns" ? "aspect-[3/4]" : "aspect-[4/3]"}`}
                        >
                          <Image
                            src={entry.image}
                            alt={entry.imageAlt}
                            fill
                            sizes={
                              id === "campaigns"
                                ? "(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 22vw"
                                : "(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 30vw"
                            }
                            className="object-contain p-2"
                          />
                        </div>
                        <div className="flex flex-1 flex-col px-5 pt-1 pb-6">
                          <p className="mb-3 text-xs text-gold-dark">
                            {entry.dateLabel}
                          </p>
                          <h3 className="font-[Georgia,serif] text-xl leading-snug group-hover:text-[#980e0d]">
                            {entry.title}
                          </h3>
                          <p className="mt-3 mb-5 text-sm leading-7 text-[#78685c]">
                            {entry.summary}
                          </p>
                          <span className="mt-auto inline-flex items-center gap-3 text-xs font-semibold text-[#980e0d]">
                            {id === "campaigns"
                              ? "View campaign"
                              : "View photographs"}{" "}
                            <ArrowRight size={15} aria-hidden="true" />
                          </span>
                        </div>
                      </Link>
                    </li>
                  ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </main>
  );
}
