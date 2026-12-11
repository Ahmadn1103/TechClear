import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
// Playfair is only used for section headings below the fold, so it is not
// preloaded: it no longer competes with the hero for bandwidth on slow links.
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  preload: false,
});
// Hanken Grotesk is loaded by app/vsl/layout.tsx, the only page that uses it.

const TITLE = "Tech Clear | Custom AI Agents and Automation for Small Businesses";
const DESCRIPTION =
  "Tech Clear builds custom AI agents and workflow automation for startups, small businesses, and local businesses in the DMV. Book a free discovery call to see where your time is going.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "custom AI agents",
    "business automation",
    "workflow automation",
    "AI automation for small business",
    "AI consulting for startups",
    "local business automation",
    "DMV AI agency",
    "Washington DC AI automation",
    "Tech Clear",
  ],
  authors: [{ name: "Tech Clear" }],
  creator: "Tech Clear",
  metadataBase: new URL("https://techclear.org"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "https://techclear.org",
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Tech Clear",
    images: [
      {
        url: "/assets/branding/og-image.png",
        width: 1200,
        height: 630,
        alt: "Tech Clear: custom AI agents and automation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/assets/branding/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/assets/branding/5.png", type: "image/png" },
    ],
    shortcut: "/assets/branding/5.png",
    apple: [
      { url: "/assets/branding/5.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      { rel: "mask-icon", url: "/assets/branding/5.png" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Tech Clear",
              url: "https://techclear.org",
              logo: "https://techclear.org/assets/branding/1.png",
              email: "contact@techclear.org",
              description: DESCRIPTION,
            }),
          }}
        />
      </head>
      <body className={`${inter.variable} ${playfair.variable} font-sans bg-black text-[#f4f4f5] antialiased cursor-none`}>
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
