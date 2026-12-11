import Image from "next/image";
import Link from "next/link";
import { CONTACT_EMAIL, INSTAGRAM_URL, LINKEDIN_URL, NAV_LINKS } from "@/lib/site";

const LINK =
  "hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

export default function SiteFooter() {
  return (
    <footer className="px-6 md:px-16 py-10 md:py-16 bg-black border-t border-white/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8 md:gap-12">
      <div className="flex flex-col gap-4">
        <Link
          href="/"
          aria-label="Tech Clear home"
          className="flex items-center w-fit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <div className="relative w-12 h-12 md:w-14 md:h-14 overflow-hidden">
            <Image
              src="/assets/branding/1.png"
              alt="Tech Clear"
              fill
              sizes="56px"
              className="object-cover object-center scale-[1.15]"
            />
          </div>
        </Link>
        <p className="text-[11px] font-semibold tracking-[0.15em] uppercase text-white">
          © 2026 Tech Clear.
        </p>
      </div>

      <div className="flex flex-col gap-6">
        <nav
          aria-label="Footer navigation"
          className="flex flex-row flex-wrap gap-x-8 gap-y-4 md:gap-x-12 text-[11px] font-semibold tracking-[0.15em] uppercase text-zinc-400"
        >
          {NAV_LINKS.map(({ label, href }) => (
            <Link key={href} href={href} className={LINK}>
              {label}
            </Link>
          ))}
        </nav>

        <ul className="flex flex-row flex-wrap gap-x-8 gap-y-4 text-zinc-400">
          <li>
            <a href={`mailto:${CONTACT_EMAIL}`} className={`flex items-center gap-2 w-fit ${LINK}`}>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-10 6L2 7" />
              </svg>
              <span className="text-[11px] font-semibold tracking-[0.15em]">{CONTACT_EMAIL}</span>
            </a>
          </li>
          <li>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-2 w-fit ${LINK}`}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
              </svg>
              <span className="text-[11px] font-semibold tracking-[0.15em] uppercase">
                Instagram <span className="sr-only">(opens in a new tab)</span>
                <span aria-hidden="true">@Techclear.co</span>
              </span>
            </a>
          </li>
          <li>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-2 w-fit ${LINK}`}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
              <span className="text-[11px] font-semibold tracking-[0.15em] uppercase">
                LinkedIn <span className="sr-only">(opens in a new tab)</span>
              </span>
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
