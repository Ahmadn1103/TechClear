// Single source of truth for site-wide constants (Phase 1, requirements v2.1).

export const SITE_NAME = "Tech Clear"; // always two words in copy
export const SITE_URL = "https://techclear.org";
export const CONTACT_EMAIL = "contact@techclear.org";
export const INSTAGRAM_URL = "https://www.instagram.com/techclear.co";
export const LINKEDIN_URL = "https://www.linkedin.com/in/abdullahrafiq1";

// Every discovery-call button opens this directly, in a new tab, no redirect.
export const DISCOVERY_CALL_URL = "https://calendly.com/contact-techclear/30min";
export const DISCOVERY_CALL_LABEL = "Book your free discovery call";

// Brand
export const BRAND_COBALT = "#211FFC";

// Header/footer nav. Homepage items are anchors; Bootcamp is its own page.
// Homepage anchors follow the page order, so the header highlight moves
// left to right as the visitor scrolls.
export const NAV_LINKS = [
  { label: "Services", href: "/#services" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Who it's for", href: "/#who-it-is-for" },
  { label: "DC Chamber", href: "/#dc-chamber" },
  { label: "About", href: "/#about" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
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
