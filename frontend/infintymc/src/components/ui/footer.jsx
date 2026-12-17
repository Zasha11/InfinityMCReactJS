import { images } from "../../lib/images";
const infinityLogo = images["infinity-logo.png"];
import { Link } from "../ui/link";
import { Image } from "../ui/image";
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  Smartphone,
} from "lucide-react";
import { officeAddress, officeMapsUrl } from "../../lib/office-location";

export function Footer() {
  return (
    <footer className="border-t-4 border-gold bg-[#2e1c19] text-[#f9f2e8] [&_a:focus-visible]:rounded-[3px] [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-[#e7c79e] [&_a:focus-visible]:outline-offset-5">
      <div className="mx-auto max-w-360 px-12 max-[1000px]:px-6">
        <div className="flex items-center justify-between gap-10 border-b border-white/12 py-12 max-[600px]:flex-col max-[600px]:items-start max-[600px]:gap-6 max-[600px]:py-9">
          <div>
            <p className="mb-3.5 text-[11px] font-semibold tracking-[0.15em] text-gold-light">
              LET’S MOVE FORWARD, TOGETHER
            </p>
            <h2 className="max-w-162.5 font-[Georgia,serif] text-[clamp(27px,3vw,38px)] leading-[1.25] font-normal tracking-[-0.02em] text-balance">
              Your next chapter starts with a conversation.
            </h2>
          </div>
          <a
            href="https://wa.me/60168899684"
            aria-label="Chat with Puan Srima on WhatsApp"
            className="inline-flex shrink-0 items-center justify-center gap-7 rounded-[5px] border border-gold bg-gold-light px-6.25 py-3.75 text-sm font-semibold text-[#332019] no-underline hover:bg-[#fff0d8]"
          >
            Let’s talk <ArrowRight size={19} aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-[1fr_0.85fr_1.2fr] gap-16 py-13 max-[1000px]:grid-cols-2 max-[1000px]:gap-10 max-[600px]:grid-cols-1 max-[600px]:gap-8 max-[600px]:py-9 [&_h3]:mb-6 [&_h3]:text-[13px] [&_h3]:font-semibold [&_h3]:text-[#fff6eb]">
          <div className="max-[1000px]:col-span-full max-[600px]:col-auto">
            <Link
              href="/"
              className="inline-flex items-center gap-3.5 font-[Georgia,serif] text-[26px] leading-[1.15] font-bold text-[#f4e3cb] no-underline max-[600px]:gap-3"
              aria-label="Infinity Management Consultants home"
            >
              <Image
                src={infinityLogo}
                alt="新英菲 Infinity"
                sizes="(max-width: 600px) 88px, 112px"
                className="block h-auto w-28 shrink-0 rounded-[4px] bg-white p-1.5 max-[600px]:w-22"
              />
              <span className="block font-[Georgia,serif] text-[32px] leading-[1.25] font-bold max-[600px]:text-2xl">
                Management
                <br />
                Consultants
              </span>
            </Link>
            <p className="my-5.5 max-w-80 text-sm leading-[1.85] text-[#d0beb1] max-[1000px]:max-w-130">
              Practical guidance. Lasting partnerships. Supporting your business
              from its first steps to its next stage of growth.
            </p>
            <a
              className="inline-flex items-center gap-2.5 text-[13px] text-[#ead5ba] no-underline [overflow-wrap:anywhere] hover:text-[#fff7e9] hover:underline hover:underline-offset-4"
              href="mailto:sec.imconsultants@gmail.com"
            >
              <Mail size={16} aria-hidden="true" />
              sec.imconsultants@gmail.com
            </a>
          </div>

          <section aria-labelledby="footer-social-heading">
            <h3 id="footer-social-heading">Social media</h3>
            <a
              href="https://www.facebook.com/profile.php?id=100083136200328"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Infinity Management Consultants on Facebook (opens in a new tab)"
              className="inline-flex min-h-11 items-center gap-3 text-[13px] text-[#ead5ba] no-underline hover:text-[#fff7e9] hover:underline hover:underline-offset-4"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-full border border-[#bd9867]/50 text-[#d8b783]">
                <svg
                  width={20}
                  height={20}
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </span>
              Facebook
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </section>

          <div>
            <h3>Where to find us</h3>
            <div className="mb-5.5 flex items-start gap-3 [&>svg]:mt-0.5 [&>svg]:shrink-0 [&>svg]:text-[#d8b783] [&_h4]:mb-2 [&_h4]:text-[13px] [&_h4]:font-medium [&_h4]:text-[#ead5ba] [&_address]:text-xs [&_address]:leading-[1.9] [&_address]:text-[#d0beb1] [&_address]:not-italic">
              <MapPin size={18} aria-hidden="true" />
              <div>
                <h4>Principal office · Kuching</h4>
                <address>
                  <a
                    href={officeMapsUrl}
                    className="no-underline hover:underline hover:underline-offset-4"
                  >
                    {officeAddress}
                  </a>
                </address>
              </div>
            </div>
            <div className="mb-5.5 flex items-start gap-3 text-[13px] text-[#ead5ba]">
              <Smartphone
                size={18}
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-[#d8b783]"
              />
              <div className="flex flex-col items-start gap-2">
                <h4 className="text-[13px] font-medium">Mobile</h4>
                <a
                  className="no-underline hover:text-[#fff7e9] hover:underline hover:underline-offset-4"
                  href="tel:+60168686646"
                >
                  <span className="whitespace-nowrap">+(6) 016-868 6646</span>{" "}
                  (Madam Stella)
                </a>
                <a
                  className="no-underline hover:text-[#fff7e9] hover:underline hover:underline-offset-4"
                  href="tel:+60168899684"
                >
                  <span className="whitespace-nowrap">+(6) 016-889 9684</span>{" "}
                  (Puan Srima)
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3 text-[13px] text-[#ead5ba]">
              <Phone
                size={18}
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-[#d8b783]"
              />
              <div className="flex flex-col items-start gap-2 tabular-nums">
                <h4 className="text-[13px] font-medium">Tel</h4>
                <a
                  className="whitespace-nowrap no-underline hover:text-[#fff7e9] hover:underline hover:underline-offset-4"
                  href="tel:+6082428188"
                >
                  +(6) 082-428188
                </a>
                <a
                  className="whitespace-nowrap no-underline hover:text-[#fff7e9] hover:underline hover:underline-offset-4"
                  href="tel:+6082265936"
                >
                  +(6) 082-265936
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-6 border-t border-white/12 py-6 text-[11px] leading-[1.7] text-[#c3afa1] [&_nav]:flex [&_nav]:flex-wrap [&_nav]:gap-6 [&_a]:inline-flex [&_a]:items-center [&_a]:gap-1.25 [&_a]:no-underline [&_a:hover]:text-[#fff7e9] [&_a:hover]:underline [&_a:hover]:underline-offset-4 max-[600px]:flex-col max-[600px]:items-start max-[600px]:gap-4 max-[600px]:[&_nav]:gap-5">
          <p>© 2026 Infinity Management Consultants. All rights reserved.</p>
          <nav aria-label="Footer navigation">
            <Link href="/">Home</Link>
            <Link href="/about">About us</Link>
            <Link href="/#services">Services</Link>
            <Link href="/news-events">News &amp; events</Link>
            <Link href="/reading-room">Reading Room</Link>
            <a href="mailto:sec.imconsultants@gmail.com">
              Contact us <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
