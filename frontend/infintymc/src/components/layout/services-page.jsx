import { Link } from "../ui/link";
import { ServiceCategoryCards } from "../services/service-category-cards";
export default function ServicesPage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="flex-1 bg-[#fffdf9] text-[#38251b]"
    >
      <div className="mx-auto max-w-360 px-6 py-12 sm:px-12 sm:py-16">
        <nav aria-label="Breadcrumb" className="mb-10 text-xs text-[#78685c]">
          <ol className="flex gap-3">
            <li>
              <Link
                href="/"
                className="hover:text-[#980e0d] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-gold-dark"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">Services</li>
          </ol>
        </nav>
        <p className="mb-4 text-xs font-semibold tracking-[0.15em] text-gold-dark">
          HOW WE CAN HELP
        </p>
        <h1 className="font-[Georgia,serif] text-4xl leading-tight sm:text-5xl">
          Support at every stage.
        </h1>
        <p className="mt-5 max-w-180 text-base leading-8 text-[#78685c]">
          Explore our main service areas and choose a category to find the
          support you need.
        </p>
        <div className="mt-10">
          <ServiceCategoryCards headingLevel={2} />
        </div>
      </div>
    </main>
  );
}
