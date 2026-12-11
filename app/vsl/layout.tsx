import { Hanken_Grotesk } from "next/font/google";

// Only /vsl uses Hanken Grotesk, so it is loaded here instead of on every page.
const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken", display: "swap" });

export default function VslLayout({ children }: { children: React.ReactNode }) {
  return <div className={hanken.variable}>{children}</div>;
}
