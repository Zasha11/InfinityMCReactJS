import { Link } from "../ui/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
export function ServiceCategoryPage({ category }) {
  const Icon = category.icon;
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="flex-1 bg-[#fffdf9] text-[#38251b] [&_a:focus-visible]:outline-3 [&_a:focus-visible]:outline-offset-4 [&_a:focus-visible]:outline-gold-dark"
    >
      <section className="border-b border-gold-border bg-gold-soft">
        <div className="mx-auto max-w-360 px-6 py-12 sm:px-12 sm:py-16">
          <nav aria-label="Breadcrumb" className="mb-10 text-xs text-[#78685c]">
            <ol className="flex flex-wrap items-center gap-3">
              <li>
                <Link href="/" className="hover:text-[#980e0d]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/services" className="hover:text-[#980e0d]">
                  Services
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">{category.label}</li>
            </ol>
          </nav>
          <Icon
            size={40}
            strokeWidth={1.4}
            aria-hidden="true"
            className="mb-6 text-gold-dark"
          />
          <p className="mb-4 text-xs font-semibold tracking-[0.15em] text-gold-dark">
            OUR SERVICES
          </p>
          <h1 className="font-[Georgia,serif] text-4xl leading-tight sm:text-5xl lg:text-6xl">
            {category.label}
          </h1>
          <p className="mt-5 max-w-180 text-base leading-8 text-[#78685c]">
            {category.description}
          </p>
        </div>
      </section>

      <section
        aria-labelledby="category-services-heading"
        className="mx-auto max-w-360 px-6 py-12 sm:px-12 sm:py-16"
      >
        <h2
          id="category-services-heading"
          className="font-[Georgia,serif] text-3xl leading-tight"
        >
          How we can help
        </h2>
        <p className="mt-4 text-sm leading-7 text-[#78685c]">
          Choose a service below to explore the details and the support
          available.
        </p>
        <ul className="mt-8 grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {category.children.map((service, index) => (
            <li key={service.href}>
              <Link
                href={service.href}
                className="group flex h-full flex-col rounded-lg border border-[#e9e0d5] border-t-3 border-t-gold bg-white p-7 text-[#38251b] no-underline shadow-[0_6px_22px_#805d2608] transition-[border-color,box-shadow] hover:border-gold hover:shadow-[0_8px_28px_#805d2614] motion-reduce:transition-none"
              >
                <span
                  aria-hidden="true"
                  className="mb-5 text-xs font-semibold tracking-widest text-gold-dark"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-[Georgia,serif] text-2xl leading-snug group-hover:text-[#980e0d]">
                  {service.label}
                </h3>
                <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-[#980e0d]">
                  View service <ArrowRight size={16} aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/services"
          className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-[#980e0d] no-underline hover:underline hover:underline-offset-4"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          All services
        </Link>
      </section>
    </main>
  );
}
