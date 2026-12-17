import { images } from "../../lib/images";
import { InfinityMallLogo } from "../ui/infinity-mall-logo";
const officeBanner = images["banners/banner-0.webp"];
const handshakeBackground = images["banners/consultancy-handshake.png"];
const awards2014Banner = images["banners/sme100-awards-2014.jpg"];
const awards2018Banner = images["banners/banner-2.webp"];

import { useEffect, useState } from "react";
import { Image } from "../ui/image";
import { ArrowUpRight } from "lucide-react";

const slides = [
  {
    eyebrow: "VISIT OUR OFFICE",
    title: "A familiar face for your business.",
    description:
      "Meet our team in Kuching for practical support with your company’s next steps.",
    image: officeBanner,
    imageViewBox: "90 55 1670 700",
    imageAlt:
      "Infinity Management Consultants office building in Gala City, Kuching",
    caption: "Let’s talk business.",
  },
  {
    eyebrow: "SME100 AWARDS · 2014",
    title: "Celebrating a milestone.",
    description:
      "A look back at the SME100 Awards in 2014, an important moment in our company’s journey.",
    image: awards2014Banner,
    imageViewBox: "0 7 770 433",
    imageAlt: "Group photograph at the SME100 Awards ceremony in 2014",
    caption: "Part of our story.",
  },
  {
    eyebrow: "BUSINESS EXCELLENCE · 2018",
    title: "A commitment to service.",
    description:
      "Remembering the 2018 Sin Chew Business Excellence Awards and the people behind our progress.",
    image: awards2018Banner,
    imageViewBox: "1260 258 930 500",
    imageAlt:
      "Award presentation at the Sin Chew Business Excellence Awards in 2018",
    caption: "Built on lasting relationships.",
  },
];

export function HeroSlideshow() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      if (!document.hidden)
        setIndex((current) => (current + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
      <section
        className="relative isolate w-full overflow-hidden border-b border-gold/30 bg-[#675442] text-[#fff9ee]"
        aria-labelledby="company-heading"
      >
        <Image
          src={handshakeBackground}
          alt=""
          fill
          preload
          sizes="100vw"
          className="-z-20 object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(43,31,23,0.86)_0%,rgba(54,39,28,0.7)_42%,rgba(65,47,32,0.18)_76%,rgba(65,47,32,0.1)_100%)] max-[640px]:bg-[linear-gradient(180deg,rgba(43,31,23,0.84)_0%,rgba(54,39,28,0.65)_52%,rgba(65,47,32,0.2)_100%)]"
        />
        <div className="grid min-h-110 grid-cols-[minmax(0,1fr)_minmax(0,21rem)] items-center gap-12 px-12 py-12 max-[900px]:grid-cols-[minmax(0,1fr)_minmax(0,18rem)] max-[900px]:gap-6 max-[900px]:px-6 max-[640px]:grid-cols-1 max-[640px]:gap-8 max-[640px]:py-10">
          <div className="flex w-full items-center py-4 max-[640px]:py-0">
            <div className="self-center">
              <p className="mb-5 text-xs font-bold tracking-[0.13em] text-[#eed3a5]">
                YOUR TRUSTED BUSINESS PARTNER
              </p>
              <h1
                id="company-heading"
                className="m-0 max-w-155 font-[Georgia,serif] text-[clamp(38px,4.3vw,62px)] leading-[1.08] font-bold tracking-[-0.035em] text-balance max-[900px]:text-[42px] max-[640px]:text-[40px]"
              >
                Infinity Management Consultants
              </h1>
              <p className="mt-6 max-w-127.5 text-base leading-[1.8] text-[#f3e9dc]">
                We help businesses in Malaysia start, manage and grow with
                company incorporation, corporate secretarial and business
                advisory services.
              </p>
            </div>
          </div>
          <a
            href="https://infi-mall.sitegiant.co/"
            aria-label="Explore InfinityMall"
            className="group relative isolate flex min-h-80 w-full min-w-0 max-w-84 flex-col items-center justify-center justify-self-end overflow-hidden rounded-2xl border border-[#e7cc98]/65 bg-[#fffaf1]/95 p-7 text-center text-[#38251b] no-underline shadow-[0_16px_48px_#291c1726] transition-[transform,box-shadow,border-color] duration-400 ease-out before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:bg-[radial-gradient(ellipse_at_center,#e7cc9840,transparent_75%)] before:opacity-0 before:transition-opacity before:duration-400 before:content-[''] hover:border-gold hover:shadow-[0_20px_54px_#291c1733,inset_0_0_48px_#b58a421a] hover:before:opacity-100 focus-visible:border-gold focus-visible:shadow-[0_20px_54px_#291c1733,inset_0_0_48px_#b58a421a] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#eed3a5] focus-visible:before:opacity-100 motion-safe:hover:-translate-y-1 motion-safe:focus-visible:-translate-y-1 motion-reduce:transition-none motion-reduce:before:transition-none max-[900px]:p-6 max-[640px]:justify-self-center"
          >
            <InfinityMallLogo className="h-auto w-full max-w-48 transition-transform duration-400 ease-out motion-safe:group-hover:scale-[1.035] motion-safe:group-focus-visible:scale-[1.035] motion-reduce:transition-none" />
            <p className="mx-auto my-5 max-w-65 text-sm leading-[1.7] text-[#6a5a4f]">
              Playful squishy characters to brighten your everyday.
            </p>
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-gold-dark">
              Explore InfinityMall
              <ArrowUpRight
                size={17}
                aria-hidden="true"
                className="transition-transform duration-400 ease-out motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-focus-visible:translate-x-0.5 motion-safe:group-focus-visible:-translate-y-0.5 motion-reduce:transition-none"
              />
            </span>
          </a>
        </div>
      </section>
      <section
        className="relative w-full overflow-hidden border-y border-gold/60 bg-[#fffdf9] text-[#38251b]"
        aria-label="Business introduction slideshow"
      >
        <div
          className="isolate grid"
          role="region"
          aria-label="Business introduction slideshow"
          aria-roledescription="carousel"
          aria-live="off"
        >
          {slides.map((slide, slideIndex) => {
            const active = slideIndex === index;
            const previous =
              slideIndex === (index + slides.length - 1) % slides.length;
            return (
              <div
                key={slide.eyebrow}
                className={`min-w-0 bg-[#fffdf9] [grid-area:1/1] ${
                  active
                    ? "visible z-2 [clip-path:inset(0_0_0_0)] transition-[clip-path] duration-850 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                    : previous
                      ? "pointer-events-none visible z-1 [clip-path:inset(0_0_0_0)]"
                      : "invisible [clip-path:inset(0_100%_0_0)]"
                }`}
                aria-hidden={!active}
                inert={!active}
              >
                <div className="grid h-full min-h-100 grid-cols-2 items-stretch max-[760px]:grid-cols-1 max-[760px]:gap-0">
                  <div className="relative col-start-2 row-start-1 aspect-video w-full min-w-0 self-stretch overflow-hidden bg-[#fffdf9] max-[760px]:col-start-1 max-[760px]:row-start-2 max-[760px]:self-start">
                    <svg
                      role="img"
                      aria-label={slide.imageAlt}
                      viewBox={slide.imageViewBox}
                      preserveAspectRatio="xMidYMid slice"
                      className="absolute inset-0 h-full w-full"
                    >
                      <image
                        href={slide.image.src}
                        width={slide.image.width}
                        height={slide.image.height}
                      />
                    </svg>
                  </div>
                  <div className="col-start-1 row-start-1 self-center px-12 pt-12 pb-22 max-[900px]:px-6 max-[900px]:pt-6 max-[900px]:pb-20">
                    <div className="self-center">
                      <p className="mb-4 text-xs font-bold tracking-[0.13em] text-gold-dark">
                        {slide.eyebrow}
                      </p>
                      <h2 className="m-0 max-w-195 font-[Georgia,serif] text-[clamp(28px,3vw,42px)] leading-[1.08] font-bold tracking-[-0.035em] text-balance">
                        {slide.title}
                      </h2>
                      <p className="mt-6 max-w-140 text-[15px] leading-[1.8] text-[#6a5a4f]">
                        {slide.description}
                      </p>
                    </div>
                    <div className="mt-4 flex flex-wrap items-center gap-4 max-[640px]:gap-3">
                      <p className="m-0 font-[Georgia,serif] text-base leading-[1.6] text-[#76532e] italic">
                        {slide.caption}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="absolute bottom-6 left-12 z-3 flex items-center justify-center gap-1 max-[900px]:left-6">
          {slides.map((slide, slideIndex) => (
            <button
              key={slide.eyebrow}
              type="button"
              className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0 text-[#980e0d] before:size-2 before:rounded-full before:bg-[#bfa88c] before:content-[''] hover:bg-[#eedecc] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#980e0d] aria-current:before:bg-[#980e0d]"
              aria-label={`Show slide ${slideIndex + 1}: ${slide.title}`}
              aria-current={slideIndex === index ? "true" : undefined}
              onClick={() => setIndex(slideIndex)}
            />
          ))}
        </div>
      </section>
    </>
  );
}
