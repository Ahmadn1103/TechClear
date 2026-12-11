import Link from "next/link";
import { ArrowLeft } from "lucide-react";

type Props = {
  href?: string;
  label?: string;
  className?: string;
};

// Pill-shaped "back" link: the arrow sits in its own circle and nudges left on
// hover; the pill brightens. Block-level (flex w-fit) so it always gets its own
// line and never runs into the label after it.
// Contrast: zinc-200 on black = 15:1; white on #211FFC = 7.9:1.
export default function BackLink({ href = "/", label = "Back to home", className = "" }: Props) {
  return (
    <Link
      href={href}
      className={`group flex w-fit items-center gap-3 rounded-full border border-white/15 bg-white/[0.04] py-1.5 pl-1.5 pr-5 text-sm font-medium text-zinc-200 transition-[background-color,border-color,color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-white/30 hover:bg-white/[0.08] hover:text-white active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${className}`}
    >
      <span
        aria-hidden="true"
        className="grid h-8 w-8 place-items-center rounded-full bg-[#211FFC] text-white transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-0.5"
      >
        <ArrowLeft className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-0.5" />
      </span>
      {label}
    </Link>
  );
}
