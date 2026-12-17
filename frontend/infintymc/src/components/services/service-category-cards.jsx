import { Link } from "../ui/link";
import { Image } from "../ui/image";
import { ArrowRight } from "lucide-react";
import { serviceCategories } from "../../lib/service-categories";

export function ServiceCategoryCards({ headingLevel = 3, showImages = false }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <div className="grid grid-cols-1 gap-6 min-[640px]:grid-cols-2 min-[1200px]:grid-cols-3 max-[900px]:gap-4">
      {serviceCategories.map(
        ({ icon: Icon, label, description, href, image }) => (
          <Link
            key={href}
            href={href}
            className="group flex h-full flex-col overflow-hidden rounded-lg border border-[#e9e0d5] border-t-3 border-t-gold bg-white text-[#38251b] no-underline shadow-[0_6px_22px_#805d2608] transition-[border-color,box-shadow] hover:border-gold hover:shadow-[0_8px_28px_#805d2614] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-gold-dark motion-reduce:transition-none"
          >
            {showImages && (
              <div className="relative aspect-video w-full overflow-hidden border-b border-[#e9e0d5] bg-[#f7f0e5]">
                {image.src ? (
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 1440px) 432px, (min-width: 1200px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.035] motion-safe:group-focus-visible:scale-[1.035] motion-reduce:transition-none"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[radial-gradient(ellipse_at_top_right,#e7cc9850,transparent_70%)]"
                  >
                    <span className="grid size-20 place-items-center rounded-full border border-gold/20 bg-[#fffdf9]/70 text-gold-dark transition-transform duration-500 motion-safe:group-hover:scale-[1.035] motion-safe:group-focus-visible:scale-[1.035] motion-reduce:transition-none">
                      <Icon size={36} strokeWidth={1.3} />
                    </span>
                    <span className="text-[10px] font-semibold tracking-[0.15em] text-[#78685c] uppercase">
                      Image coming soon
                    </span>
                  </div>
                )}
              </div>
            )}
            <div className="flex flex-1 flex-col p-7.5 max-[900px]:p-6">
              {!showImages && (
                <Icon
                  size={30}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="mb-6 text-gold-dark"
                />
              )}
              <Heading className="mb-3.5 font-[Georgia,serif] text-[22px] leading-[1.2] font-bold group-hover:text-[#980e0d]">
                {label}
              </Heading>
              <p className="text-sm leading-[1.8] text-[#78685c]">
                {description}
              </p>
              <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-[#980e0d]">
                Explore services <ArrowRight size={16} aria-hidden="true" />
              </span>
            </div>
          </Link>
        ),
      )}
    </div>
  );
}
