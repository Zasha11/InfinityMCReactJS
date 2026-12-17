import { MapPin } from "lucide-react";
import { ServiceCategoryCards } from "../services/service-category-cards";
import { HeroSlideshow } from "../home/hero-slideshow";
import {
  officeAddress,
  officeMapsUrl,
  officeMapEmbedUrl,
} from "../../lib/office-location";

export default function HomePage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="flex-1 bg-[#fffdf9] text-[#38251b]"
    >
      <HeroSlideshow />

      <section
        className="mx-auto max-w-360 scroll-mt-6 px-12 py-18 max-[900px]:px-6 max-[900px]:py-12"
        id="services"
        aria-labelledby="services-heading"
      >
        <p className="mb-3.5 text-xs font-bold tracking-[0.13em] text-gold-dark">
          HOW WE CAN HELP
        </p>

        <h2
          id="services-heading"
          className="m-0 font-[Georgia,serif] text-[clamp(30px,3vw,40px)] leading-[1.2] font-bold tracking-[-0.02em]"
        >
          Support at every stage.
        </h2>

        <p className="mt-4.5 max-w-145 text-[15px] leading-[1.8] text-[#78685c]">
          From your first steps to your next chapter, let’s move your business
          forward.
        </p>

        <div className="mt-8">
          <ServiceCategoryCards showImages />
        </div>
      </section>

      <section
        className="mx-auto grid max-w-360 scroll-mt-6 grid-cols-2 gap-18 border-t border-[#e9e0d5] px-12 py-18 max-[900px]:gap-8 max-[900px]:px-6 max-[900px]:py-12 max-[640px]:grid-cols-1"
        id="location"
        aria-labelledby="location-heading"
      >
        <div>
          <p className="mb-3.5 text-xs font-bold tracking-[0.13em] text-gold-dark">
            FIND US
          </p>

          <h2
            id="location-heading"
            className="m-0 font-[Georgia,serif] text-[clamp(30px,3vw,40px)] leading-[1.2] font-bold tracking-[-0.02em]"
          >
            Let’s talk business.
          </h2>

          <p className="mt-4.5 max-w-145 text-[15px] leading-[1.8] text-[#78685c]">
            Get in touch to arrange a conversation with our team.
          </p>

          <div className="mt-6.5 flex items-start gap-3.5 text-[#76532e]">
            <MapPin size={22} aria-hidden="true" />

            <div>
              <h3 className="mb-2 text-[15px] font-semibold">Our office</h3>

              <address className="text-sm leading-[1.8] text-[#78685c] not-italic">
                {officeAddress}
              </address>
              <a
                href={officeMapsUrl}
                className="mt-3.5 inline-block text-sm font-semibold text-[#980e0d] underline-offset-4 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#980e0d]"
              >
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>

        <a
          className="group relative block min-h-82.5 overflow-hidden rounded-lg border border-[#e2d9cc] bg-[#e8ecdf] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#980e0d] max-[640px]:min-h-70"
          href={officeMapsUrl}
          aria-label={`Open our office location in Google Maps: ${officeAddress}`}
        >
          <iframe
            className="pointer-events-none absolute inset-0 h-full w-full border-0"
            src={officeMapEmbedUrl}
            title="Infinity Management Consultants office location"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            tabIndex={-1}
            aria-hidden="true"
          />
          <span className="absolute right-4 bottom-6 left-4 mx-auto w-fit rounded-lg border border-gold-border bg-[#fffdf9] px-5 py-3 text-center text-sm font-semibold text-[#980e0d] shadow-[0_8px_30px_#38251b0d] group-hover:bg-[#faf5ef]">
            Open in Google Maps
          </span>
        </a>
      </section>
    </main>
  );
}
