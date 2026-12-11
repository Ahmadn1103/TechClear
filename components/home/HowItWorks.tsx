"use client";

import { motion, MotionConfig } from "framer-motion";
import DiscoveryCallButton from "@/components/site/DiscoveryCallButton";
import { SECTION_IDS } from "@/lib/site";

const STEPS = [
  {
    title: "Discover",
    body: "A free call to learn how your business runs and where your time goes.",
  },
  {
    title: "Scope",
    body: "We agree what to automate first and what it will take.",
  },
  {
    title: "Build",
    body: "We build and test your agents and workflows with you.",
  },
  {
    title: "Hand off",
    body: "We train your team and leave you with a system you can run.",
  },
] as const;

// Contrast (WCAG): cobalt #211FFC on white 7.9:1, on card #F3F3FF 7.2:1;
// ink #0B1030 on card 16:1; body #3B3F5C on card 9:1; white on cobalt 7.9:1.
export default function HowItWorks() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id={SECTION_IDS.howItWorks}
        aria-labelledby="how-it-works-heading"
        className="bg-white text-[#0B1030] border-b border-[#211FFC]/15 scroll-mt-24"
      >
        <div className="px-6 md:px-16 py-16 md:py-28 max-w-[1400px] mx-auto">
          <p className="text-[11px] md:text-[12px] font-bold tracking-[0.25em] uppercase text-[#211FFC] mb-4">
            How it works
          </p>
          <h2
            id="how-it-works-heading"
            className="font-playfair italic text-4xl md:text-6xl leading-tight max-w-3xl text-balance text-[#0B1030]"
          >
            How it works
          </h2>

          <ol className="mt-10 md:mt-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
            {STEPS.map((step, i) => (
              <motion.li
                key={step.title}
                className="rounded-2xl bg-[#F3F3FF] border border-[#211FFC]/10 p-6 md:p-7 flex flex-col gap-3"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }}
              >
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#211FFC] text-base font-bold text-white"
                >
                  {i + 1}
                </span>
                <h3 className="text-xl md:text-2xl font-extrabold tracking-tight text-[#0B1030]">{step.title}</h3>
                <p className="text-base leading-relaxed text-[#3B3F5C]">{step.body}</p>
              </motion.li>
            ))}
          </ol>

          <div className="mt-10 md:mt-14">
            {/* Default focus ring is white (invisible on this white section): override to ink. */}
            <DiscoveryCallButton className="focus-visible:outline-[#0B1030]!" />
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
