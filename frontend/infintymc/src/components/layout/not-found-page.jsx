import { Link } from "../ui/link";

export default function NotFoundPage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="flex-1 bg-[#fffdf9] px-6 py-20 text-[#38251b] sm:px-12"
    >
      <div className="mx-auto max-w-360">
        <p className="mb-4 text-xs font-semibold tracking-widest text-gold-dark">
          PAGE NOT FOUND
        </p>
        <h1 className="font-[Georgia,serif] text-4xl">
          Let’s find your next step.
        </h1>
        <p className="mt-5 text-sm leading-7 text-[#78685c]">
          This page isn’t available. Explore our services or return to the home
          page.
        </p>
        <div className="mt-8 flex gap-6 text-sm font-semibold text-[#980e0d]">
          <Link href="/services" className="underline underline-offset-4">
            Explore services
          </Link>
          <Link href="/" className="underline underline-offset-4">
            Home
          </Link>
        </div>
      </div>
    </main>
  );
}
