import { useSyncExternalStore } from "react";
import { ArrowUp } from "lucide-react";

function subscribe(onChange) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

function isScrolled() {
  return window.scrollY > 320;
}

function serverSnapshot() {
  return false;
}

export function BackToTop() {
  const visible = useSyncExternalStore(subscribe, isScrolled, serverSnapshot);

  if (!visible) return null;

  return (
    <button
      type="button"
      aria-label="Back to top"
      title="Back to top"
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
            .matches
            ? "instant"
            : "smooth",
        })
      }
      className="fixed right-6 bottom-[max(1.5rem,env(safe-area-inset-bottom))] z-30 grid size-13 cursor-pointer place-items-center rounded-full border border-gold bg-[#980e0d] text-[#fff9ee] shadow-[0_6px_24px_#38251b33] transition-colors hover:bg-[#7c0a09] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-gold-dark motion-reduce:transition-none max-sm:right-5"
    >
      <ArrowUp size={22} strokeWidth={1.8} aria-hidden="true" />
    </button>
  );
}
