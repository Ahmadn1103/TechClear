import { ArrowRight } from "lucide-react";
import { DISCOVERY_CALL_LABEL, DISCOVERY_CALL_URL } from "@/lib/site";

type Props = {
  // primary: cobalt fill (dark/white sections). light: white fill, cobalt
  // text (cobalt sections and the ink header). secondary: white outline.
  variant?: "primary" | "secondary" | "light";
  label?: string;
  className?: string;
};

// The ONLY way to link to the discovery call. Opens the Calendly/Zoom event
// directly in a new tab (no redirect), per requirements v2.1 section 07.
export default function DiscoveryCallButton({
  variant = "primary",
  label = DISCOVERY_CALL_LABEL,
  className = "",
}: Props) {
  const base =
    "group inline-flex items-center justify-between sm:justify-start gap-3 px-7 py-4 md:px-10 md:py-5 font-bold text-[12px] md:text-[13px] tracking-[0.15em] uppercase transition-[background-color,color,transform] duration-200 active:scale-[0.98] rounded-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
  const styles =
    variant === "primary"
      ? "bg-[#211FFC] text-white hover:bg-[#3a38ff]"
      : variant === "light"
        ? "bg-white text-[#211FFC] hover:bg-[#E8E8FF]"
        : "border border-white text-white hover:bg-white hover:text-black";
  return (
    <a
      href={DISCOVERY_CALL_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${styles} ${className}`}
    >
      {label}
      <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
    </a>
  );
}
