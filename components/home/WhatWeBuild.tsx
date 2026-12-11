"use client";

import { motion, MotionConfig } from "framer-motion";
import DiscoveryCallButton from "@/components/site/DiscoveryCallButton";
import { SECTION_IDS } from "@/lib/site";

const CARDS = [
  {
    title: "Marketing agents",
    body: "Newsletters, social content and outreach that sound like you and run on your schedule.",
  },
  {
    title: "Proposal and quote agents",
    body: "Turn a new lead into a clear proposal in minutes instead of hours.",
  },
  {
    title: "Automated workflows",
    body: "Follow-ups, reminders, reporting and admin tasks that run without you.",
  },
  {
    title: "Team training",
    body: "Hands-on sessions so your people can use and maintain what we build.",
  },
] as const;

export default function WhatWeBuild() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id={SECTION_IDS.services}
        aria-labelledby="services-heading"
        className="px-6 md:px-16 py-20 md:py-32 max-w-[1400px] mx-auto border-b border-white/10 scroll-mt-24"
      >
        <p className="text-[11px] md:text-[12px] font-bold tracking-[0.25em] uppercase text-zinc-400 mb-4">
          What we build
        </p>
        <h2
          id="services-heading"
          className="font-playfair italic text-4xl md:text-6xl leading-tight max-w-3xl text-balance"
        >
          What we build
        </h2>

        <ul className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10 border border-white/10">
          {CARDS.map((card, i) => (
            <motion.li
              key={card.title}
              className="bg-black p-8 md:p-12 flex flex-col gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.1, ease: "easeOut" }}
            >
              <span aria-hidden="true" className="text-[12px] font-bold tracking-[0.25em] text-zinc-400">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-xl md:text-2xl font-bold tracking-tight text-white">{card.title}</h3>
              <p className="text-base md:text-lg leading-relaxed text-zinc-300">{card.body}</p>
              <span aria-hidden="true" className="mt-2 block h-[3px] w-10 bg-[#211FFC]" />
            </motion.li>
          ))}
        </ul>

        <div className="mt-12 md:mt-16">
          <DiscoveryCallButton />
        </div>
      </section>
    </MotionConfig>
  );
}
