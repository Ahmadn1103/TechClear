// Single source of truth for site-wide constants (Phase 1, requirements v2.1).

export const SITE_NAME = "Tech Clear"; // always two words in copy
export const SITE_URL = "https://techclear.org";
export const CONTACT_EMAIL = "contact@techclear.org";
export const INSTAGRAM_URL = "https://www.instagram.com/techclear.co";
export const LINKEDIN_URL = "https://www.linkedin.com/company/techclear"; // TODO(Abdullah): confirm exact LinkedIn URL

// Every discovery-call button opens this directly, in a new tab, no redirect.
export const DISCOVERY_CALL_URL = "https://calendly.com/abdullah-r52/free-ai-discovery-call";
export const DISCOVERY_CALL_LABEL = "Book your free discovery call";

// Brand
export const BRAND_COBALT = "#211FFC";

// Header/footer nav. Homepage items are anchors; Bootcamp is its own page.
export const NAV_LINKS = [
  { label: "Services", href: "/#services" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "About", href: "/#about" },
  { label: "FAQ", href: "/#faq" },
  { label: "Bootcamp", href: "/bootcamp" },
] as const;

// Homepage section ids (anchors). Section components must use exactly these.
export const SECTION_IDS = {
  hero: "hero",
  proof: "proof",
  services: "services", // "What we build"
  howItWorks: "how-it-works",
  whoFor: "who-it-is-for",
  chamber: "dc-chamber",
  about: "about",
  faq: "faq",
  contact: "contact", // final CTA + B2B inquiry form
} as const;
