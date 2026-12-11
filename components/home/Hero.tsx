"use client";

import { Fragment, useEffect, useRef, type PointerEvent } from "react";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { motion, MotionConfig, useMotionValue } from "framer-motion";
import { SECTION_IDS } from "@/lib/site";
import DiscoveryCallButton from "@/components/site/DiscoveryCallButton";
import HeroAgentRun from "@/components/home/HeroAgentRun";

// Contrast (WCAG): white on #211FFC = 7.9:1; white/85 on #211FFC = 6.1:1.
// All ambient motion is transform/opacity (CSS in globals.css), and it stops
// under prefers-reduced-motion along with the Framer Motion entrances.
const HEADLINE = "Custom AI agents, built around how your business runs.";
const SERVICES = ["Marketing agents", "Proposal and quote agents", "Automated workflows", "Team training"];
const EASE = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  // Pause the ambient CSS animations while the hero is off screen, so they
  // cost nothing while the visitor scrolls the rest of the page.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      el.toggleAttribute("data-paused", !entry.isIntersecting);
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Card tilt (mouse only). Motion values update outside React: no re-renders.
  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    pointerX.set((e.clientX - r.left) / r.width - 0.5);
    pointerY.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onPointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const words = HEADLINE.split(" ");

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        id={SECTION_IDS.hero}
        aria-labelledby="hero-heading"
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        className="hero relative isolate overflow-hidden lg:min-h-[100dvh] lg:flex lg:flex-col bg-[#211FFC] text-white"
      >
        {/* Ambient background (decorative) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          {/* Drifting light fields, same hue family as the brand cobalt */}
          <div className="hero-drift-a will-change-transform absolute -top-[30%] -right-[15%] h-[85vmax] w-[85vmax] rounded-full bg-[radial-gradient(closest-side,rgba(143,142,255,0.55),rgba(143,142,255,0)_70%)]" />
          <div className="hero-drift-b will-change-transform absolute -bottom-[45%] -left-[20%] h-[80vmax] w-[80vmax] rounded-full bg-[radial-gradient(closest-side,rgba(10,8,120,0.75),rgba(10,8,120,0)_70%)]" />

          {/* Grid, faded at the edges, with light beams running along its lines */}
          <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_75%_70%_at_60%_40%,#000_30%,transparent_80%)]">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[size:64px_64px]" />
            <span className="hero-beam-x absolute left-0 top-[192px] h-px w-40 bg-gradient-to-r from-transparent via-white to-transparent" />
            <span className="hero-beam-x absolute left-0 top-[448px] h-px w-56 bg-gradient-to-r from-transparent via-[#C9C8FF] to-transparent [animation-delay:3.2s]" />
            <span className="hero-beam-y hidden lg:block absolute top-0 left-[832px] w-px h-40 bg-gradient-to-b from-transparent via-white to-transparent [animation-delay:1.4s]" />
            <span className="hero-beam-y hidden lg:block absolute top-0 left-[1216px] w-px h-48 bg-gradient-to-b from-transparent via-[#C9C8FF] to-transparent [animation-delay:5s]" />
          </div>

          {/* Slow orbit rings */}
          <div className="hero-spin absolute -top-[22rem] -right-[18rem] h-[44rem] w-[44rem] rounded-full border border-dashed border-white/15" />
          <div className="absolute -top-[14rem] -right-[10rem] h-[28rem] w-[28rem] rounded-full border border-white/10" />

          {/* Grain */}
          <div className="hero-grain absolute inset-0 opacity-[0.06]" />
        </div>

        <div className="relative max-w-[1320px] mx-auto px-6 md:px-12 pt-32 pb-20 md:pt-40 md:pb-24 lg:pt-32 lg:pb-16 w-full lg:flex-1 lg:flex lg:items-center">
          <div className="grid w-full grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
            {/* Copy */}
            <div className="lg:col-span-7">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 py-1.5 pl-2 pr-4 text-[13px] font-medium text-white"
              >
                <span className="relative flex h-2 w-2 ml-1">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
                </span>
                AI agents and automation for DMV businesses
              </motion.p>

              <h1
                id="hero-heading"
                className="mt-7 text-[2.6rem] leading-[1.02] sm:text-6xl md:text-7xl lg:text-[4.4rem] xl:text-[5rem] font-extrabold tracking-[-0.035em] text-balance text-white"
              >
                {words.map((word, i) => {
                  const last = i === words.length - 1;
                  return (
                    <Fragment key={i}>
                    <span className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
                      <motion.span
                        className={`inline-block ${last ? "relative" : ""}`}
                        initial={{ y: "110%" }}
                        animate={{ y: "0%" }}
                        transition={{ duration: 0.85, delay: 0.15 + i * 0.06, ease: EASE }}
                      >
                        {word}
                        {last && (
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 200 20"
                            preserveAspectRatio="none"
                            className="absolute left-0 -bottom-[0.06em] h-[0.22em] w-[84%] overflow-visible"
                          >
                            <motion.path
                              d="M3 14 C 50 4, 120 4, 197 10"
                              fill="none"
                              stroke="#C9C8FF"
                              strokeWidth="6"
                              strokeLinecap="round"
                              initial={{ pathLength: 0 }}
                              animate={{ pathLength: 1 }}
                              transition={{ duration: 0.8, delay: 1.1, ease: "easeInOut" }}
                            />
                          </svg>
                        )}
                      </motion.span>
                    </span>
                    {!last && " "}
                    </Fragment>
                  );
                })}
              </h1>

              <motion.p
                className="mt-7 md:mt-9 max-w-[38rem] text-base md:text-xl leading-relaxed text-white/85 text-pretty"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.75, ease: EASE }}
              >
                Tech Clear helps startups, small businesses and local businesses in the DMV automate the manual work that
                eats up their week, so you get your time back, spend less and make fewer mistakes.
              </motion.p>

              <motion.div
                className="mt-9 md:mt-11 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-7"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.9, ease: EASE }}
              >
                <DiscoveryCallButton
                  variant="light"
                  className="shadow-[0_18px_40px_-12px_rgba(6,5,90,0.7)] hover:-translate-y-0.5"
                />
                <Link
                  href="/#how-it-works"
                  className="group inline-flex items-center justify-center gap-2 px-2 py-3 sm:py-4 text-[12px] md:text-[13px] font-bold tracking-[0.15em] uppercase text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span className="relative">
                    See how it works
                    <span className="absolute -bottom-1.5 left-0 h-px w-full bg-white/50 transition-colors group-hover:bg-white" />
                  </span>
                  <ArrowDown className="hero-bob h-4 w-4" aria-hidden="true" />
                </Link>
              </motion.div>
            </div>

            {/* Live agent illustration */}
            <div className="lg:col-span-5 mx-auto w-full max-w-[30rem] lg:max-w-none pb-6">
              <HeroAgentRun pointerX={pointerX} pointerY={pointerY} />
            </div>
          </div>
        </div>

        {/* What we build, as a slow ticker along the hero's bottom edge.
            Decorative: the Services section lists the same items. Two identical
            halves, each wider than the viewport, so the -50% loop is seamless. */}
        <div
          aria-hidden="true"
          className="relative overflow-hidden border-t border-white/15 bg-[#1A18D6]/40 py-4 md:py-5 [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]"
        >
          <div className="hero-marquee will-change-transform flex w-max">
            {[0, 1].map((half) => (
              <div key={half} className="flex shrink-0 items-center">
                {[...SERVICES, ...SERVICES, ...SERVICES].map((s, i) => (
                  <span
                    key={i}
                    className="flex items-center gap-8 pr-8 text-sm md:text-base font-semibold text-white/90 whitespace-nowrap"
                  >
                    {s}
                    <span className="h-1.5 w-1.5 rotate-45 bg-[#C9C8FF]" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
