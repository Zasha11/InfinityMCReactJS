import { useLocation } from "react-router-dom";
import { images } from "../../lib/images";
import { serviceCategories } from "../../lib/service-categories";

const infinityLogo = images["infinity-logo.png"];

import { Link } from "../ui/link";
import { Image } from "../ui/image";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";

const navLinkClassName =
  "relative flex cursor-pointer list-none items-center justify-between gap-1.5 px-1 py-3.5 text-sm font-semibold whitespace-nowrap no-underline hover:text-[#980e0d] min-[1200px]:justify-start min-[1200px]:px-0 min-[1200px]:py-3 [&::-webkit-details-marker]:hidden [&_svg]:text-[#76532e] [&_svg]:transition-transform [&_svg]:duration-160 [&_svg]:ease-[ease] motion-reduce:[&_svg]:transition-none";
const activeLinkClassName =
  "text-[#980e0d] after:absolute after:bottom-0 after:left-1 after:h-0.5 after:w-8 after:bg-(image:--brand-gold-gradient) after:content-[''] min-[1200px]:after:-right-2 min-[1200px]:after:-left-2 min-[1200px]:after:h-0.75 min-[1200px]:after:w-auto";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
  { label: "Services", href: "/services", children: serviceCategories },
  { label: "News & events", href: "/news-events" },
  { label: "Reading Room", href: "/reading-room" },
];

export function Navbar() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [animateServices, setAnimateServices] = useState(true);
  const headerRef = useRef(null);
  const toggleRef = useRef(null);
  const servicesToggleRef = useRef(null);

  useEffect(() => {
    function dismiss(event) {
      if (event.key !== "Escape") return;
      if (servicesOpen) {
        setServicesOpen(false);
        servicesToggleRef.current?.focus();
        return;
      }
      if (open) {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }
    document.addEventListener("keydown", dismiss);
    function dismissOutside(event) {
      if (
        event.target instanceof Node &&
        !headerRef.current?.contains(event.target)
      ) {
        setServicesOpen(false);
      }
    }
    document.addEventListener("pointerdown", dismissOutside);
    return () => {
      document.removeEventListener("keydown", dismiss);
      document.removeEventListener("pointerdown", dismissOutside);
    };
  }, [open, servicesOpen]);

  function closeMenus() {
    setOpen(false);
    setServicesOpen(false);
  }

  function navigateToService() {
    // Settle the header height before navigation so its closing animation cannot
    // move the new page after the router has chosen its scroll position.
    flushSync(() => {
      setAnimateServices(false);
      closeMenus();
    });
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }

  return (
    <header
      className="relative z-30 shrink-0 border-b-2 border-gold-border bg-white text-[#291c17] [&_:is(a,button,summary):focus-visible]:rounded-[3px] [&_:is(a,button,summary):focus-visible]:outline-3 [&_:is(a,button,summary):focus-visible]:outline-[#b38a48] [&_:is(a,button,summary):focus-visible]:outline-offset-5"
      ref={headerRef}
    >
      <div className="mx-auto grid min-h-23 max-w-360 grid-cols-[auto_1fr] items-center gap-x-6 px-6 py-4 min-[1200px]:min-h-31 min-[1200px]:grid-cols-[7rem_minmax(0,1fr)_7rem] min-[1200px]:gap-x-10 min-[1200px]:px-12 max-[399px]:gap-x-3 max-[399px]:px-4">
        <Link
          href="/"
          className="flex w-fit items-center gap-3 no-underline min-[1200px]:gap-4.5"
          onClick={closeMenus}
          aria-label="Infinity Management Consultants home"
        >
          <Image
            src={infinityLogo}
            alt="æ–°è‹±è² Infinity"
            sizes="(min-width: 1200px) 112px, 88px"
            className="block h-auto w-22 shrink-0 min-[1200px]:w-28"
          />
        </Link>

        <button
          ref={toggleRef}
          type="button"
          className="grid size-11 cursor-pointer place-items-center justify-self-end rounded-[5px] border border-[#e4ded7] bg-white text-[#980e0d] min-[1200px]:hidden"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="main-navigation"
          onClick={() => {
            setOpen(!open);
            if (open) setServicesOpen(false);
          }}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>

        <nav
          id="main-navigation"
          aria-label="Main navigation"
          className={`col-span-full items-stretch gap-4.5 pt-5 pb-1 min-[1200px]:col-span-1 min-[1200px]:col-start-2 min-[1200px]:row-start-1 min-[1200px]:flex min-[1200px]:flex-row min-[1200px]:items-center min-[1200px]:justify-center min-[1200px]:p-0 ${open ? "flex flex-col" : "hidden"}`}
        >
          <ul className="m-0 flex w-full list-none flex-col items-stretch gap-0 p-0 min-[1200px]:w-auto min-[1200px]:flex-row min-[1200px]:items-center min-[1200px]:justify-center min-[1200px]:gap-8">
            {navigation.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href}>
                  {item.children ? (
                    <button
                      ref={servicesToggleRef}
                      type="button"
                      aria-expanded={servicesOpen}
                      aria-controls="services-panel"
                      onClick={() => {
                        setAnimateServices(true);
                        setServicesOpen(!servicesOpen);
                      }}
                      className={`${navLinkClassName} w-full ${active ? activeLinkClassName : ""}`}
                    >
                      {item.label}
                      <ChevronDown
                        size={13}
                        className={servicesOpen ? "rotate-180" : ""}
                        aria-hidden="true"
                      />
                    </button>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={closeMenus}
                      aria-current={pathname === item.href ? "page" : undefined}
                      className={`${navLinkClassName} ${active ? activeLinkClassName : ""}`}
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
      <div
        id="services-panel"
        inert={!servicesOpen}
        aria-hidden={!servicesOpen}
        className={`grid transition-[grid-template-rows,opacity] ${animateServices ? "duration-350" : "duration-0"} ease-in-out motion-reduce:transition-none ${servicesOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
      >
        <div className="min-h-0 overflow-hidden">
          <section
            aria-label="Our services"
            className="border-t-3 border-t-gold bg-white"
          >
            <ul className="m-0 grid list-none gap-7 px-6 py-7 min-[600px]:grid-cols-2 min-[1200px]:grid-cols-5 min-[1200px]:gap-6 min-[1200px]:px-12 min-[1200px]:py-8">
              {serviceCategories.map((child) => (
                <li key={child.href}>
                  <child.icon
                    size={24}
                    className="mb-4 text-[#98733e]"
                    aria-hidden="true"
                  />
                  <h3 className="mb-2 text-sm font-bold text-[#76532e]">
                    <Link
                      href={child.href}
                      onNavigate={navigateToService}

                      aria-current={
                        pathname === child.href ? "page" : undefined
                      }
                      className="inline-flex items-center gap-2 no-underline hover:text-[#980e0d] hover:underline hover:underline-offset-4 aria-[current=page]:text-[#980e0d]"
                    >
                      {child.label}
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </h3>
                  <p className="mb-4 text-xs leading-relaxed text-[#76675e]">
                    {child.description}
                  </p>
                  <ul className="m-0 grid list-none gap-1 border-t border-[#eee8e1] pt-3">
                    {child.children.map((service) => (
                      <li key={service.href}>
                        <Link
                          href={service.href}
                          onNavigate={navigateToService}

                          aria-current={
                            pathname === service.href ? "page" : undefined
                          }
                          className="group -mx-2 flex items-start justify-between gap-2 rounded px-2 py-2 text-[13px] leading-relaxed no-underline transition-colors hover:bg-[#faf5ef] hover:text-[#980e0d] aria-[current=page]:bg-[#faf5ef] aria-[current=page]:text-[#980e0d] motion-reduce:transition-none"
                        >
                          {service.label}
                          <ArrowRight
                            size={13}
                            className="mt-1 shrink-0 text-[#98733e] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
