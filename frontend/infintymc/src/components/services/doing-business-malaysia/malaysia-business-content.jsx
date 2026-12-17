import { YoutubePreview } from "./youtube-preview";
import { MalaysiaBusinessGuidance } from "./malaysia-business-guidance";
import {
  malaysiaBusinessCriteria,
  malaysiaBusinessVideoGroups,
} from "../../../lib/doing-business-malaysia";
export function MalaysiaBusinessContent() {
  return (
    <div className="mx-auto max-w-360 px-6 py-12 sm:px-12 sm:py-20">
      <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-gold-dark">
        INTERNATIONAL SERVICES
      </p>
      <h1 className="font-[Georgia,serif] text-3xl leading-tight sm:text-4xl">
        Doing Business in Malaysia
      </h1>
      <p className="mt-4 text-base leading-8 text-[#78685c]">
        Discover the opportunities in Malaysia.
      </p>
      <div className="mt-10 max-w-260 space-y-6 text-sm leading-7 text-[#78685c]">
        <p>
          Malaysia&apos;s development has involved strengthening domestic
          growth, economic stability, private-sector productivity, investment,
          industrial diversity and exports. The original guide places this
          progress in the context of the New Economic Policy and First Outline
          Perspective Plan of the early 1970s.
        </p>
        <p>
          For local and overseas investors considering a new venture, assess the
          resources and capabilities needed. The original page highlights these
          foundations:
        </p>
        <ul className="list-disc space-y-2 pl-5 marker:text-gold-dark">
          {malaysiaBusinessCriteria.map((criterion) => (
            <li key={criterion}>{criterion}</li>
          ))}
        </ul>
      </div>
      <section
        aria-labelledby="malaysia-business-videos-heading"
        className="mt-12 border-t border-[#e9e0d5] pt-10 sm:mt-16 sm:pt-14"
      >
        <h2
          id="malaysia-business-videos-heading"
          className="font-[Georgia,serif] text-3xl leading-tight sm:text-4xl"
        >
          See Malaysia, Truly Asia
        </h2>
        <p className="mt-4 text-sm leading-7 text-[#78685c]">
          Explore the videos linked in the original guide. Select a preview to
          watch on YouTube.
        </p>
        <p className="mt-2 text-xs leading-6 text-[#78685c]">
          Original source credits: YouTube and BestDestination.com.
        </p>
        <div className="mt-8 divide-y divide-[#e9e0d5]">
          {malaysiaBusinessVideoGroups.map(
            ({ title, description, videos }, index) => (
              <section
                key={title}
                aria-labelledby={`malaysia-video-group-${index + 1}`}
                className="py-8 first:pt-0 sm:py-10"
              >
                <h3
                  id={`malaysia-video-group-${index + 1}`}
                  className="font-[Georgia,serif] text-2xl text-[#38251b]"
                >
                  {title}
                </h3>
                <p className="mt-3 max-w-220 text-sm leading-7 text-[#78685c]">
                  {description}
                </p>
                <div
                  className={`mt-5 grid gap-6 ${videos.length > 1 ? "max-w-260 sm:grid-cols-2" : "max-w-120"}`}
                >
                  {videos.map(({ id, label }) => (
                    <YoutubePreview key={id} id={id} label={label} />
                  ))}
                </div>
              </section>
            ),
          )}
        </div>
      </section>
      <MalaysiaBusinessGuidance />
    </div>
  );
}
