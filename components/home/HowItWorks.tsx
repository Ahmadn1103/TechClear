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

export default function HowItWorks() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id={SECTION_IDS.howItWorks}
        aria-labelledby="how-it-works-heading"
        className="px-6 md:px-16 py-20 md:py-32 max-w-[1400px] mx-auto border-b border-white/10 scroll-mt-24"
      >
        <p className="text-[11px] md:text-[12px] font-bold tracking-[0.25em] uppercase text-zinc-400 mb-4">
          How it works
        </p>
        <h2
          id="how-it-works-heading"
          className="font-playfair italic text-4xl md:text-6xl leading-tight max-w-3xl text-balance"
        >
          How it works
        </h2>

        <ol className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-0 md:divide-x divide-white/10">
          {STEPS.map((step, i) => (
            <motion.li
              key={step.title}
              className="md:px-8 first:md:pl-0 last:md:pr-0 flex flex-col gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }}
            >
              <span aria-hidden="true" className="font-playfair italic text-5xl leading-none text-white">
                {i + 1}
              </span>
              <span aria-hidden="true" className="block h-[3px] w-10 bg-[#211FFC]" />
              <h3 className="text-xl md:text-2xl font-bold tracking-tight text-white">{step.title}</h3>
              <p className="text-base md:text-lg leading-relaxed text-zinc-300">{step.body}</p>
            </motion.li>
          ))}
        </ol>

        <div className="mt-12 md:mt-16">
          <DiscoveryCallButton />
        </div>
      </section>
    </MotionConfig>
  );
}
