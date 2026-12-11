"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Check, FileText, Inbox, LoaderCircle, MessageSquareText, UserCheck, Workflow } from "lucide-react";

// Decorative illustration of one automation run (website inquiry -> reply ->
// quote -> CRM -> team review). Hidden from assistive tech: it shows what the
// hero text already says. No figures or statistics, per the copy rules.
const STEPS = [
  { icon: MessageSquareText, title: "Marketing agent", detail: "Sends the lead a personal reply" },
  { icon: FileText, title: "Proposal and quote agent", detail: "Drafts a quote from your price list" },
  { icon: Workflow, title: "Automated workflow", detail: "Logs the lead and quote in your CRM" },
  { icon: UserCheck, title: "Your team", detail: "Reviews and sends with one click" },
] as const;

const STEP_MS = 1500;
const HOLD_MS = 2800;

type Props = {
  // Pointer position over the hero, -0.5..0.5 on each axis.
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
};

export default function HeroAgentRun({ pointerX, pointerY }: Props) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  // step = index of the step currently running; STEPS.length = run finished.
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (reduce || !inView) return;
    const t = setTimeout(
      () => setStep((s) => (s >= STEPS.length ? 0 : s + 1)),
      step >= STEPS.length ? HOLD_MS : STEP_MS,
    );
    return () => clearTimeout(t);
  }, [step, inView, reduce]);

  const shown = reduce ? STEPS.length : step;
  const done = shown >= STEPS.length;

  const springX = useSpring(pointerX, { stiffness: 90, damping: 18 });
  const springY = useSpring(pointerY, { stiffness: 90, damping: 18 });
  const rotateY = useTransform(springX, [-0.5, 0.5], [-7, 7]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [6, -6]);
  const shiftX = useTransform(springX, [-0.5, 0.5], [-14, 14]);
  const shiftY = useTransform(springY, [-0.5, 0.5], [-10, 10]);

  return (
    <div ref={ref} aria-hidden="true" className="relative [perspective:1200px]">
      <motion.div
        initial={{ opacity: 0, y: 40, rotateX: 12 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          style={reduce ? undefined : { rotateX, rotateY }}
          className="relative rounded-3xl border border-white/20 bg-white/[0.1] p-2 will-change-transform shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_40px_80px_-20px_rgba(6,5,90,0.65)]"
        >
          <div className="rounded-[1.15rem] bg-[#0E1238] p-5 sm:p-6 ring-1 ring-white/10">
            {/* Window bar */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </span>
                <span className="text-[13px] font-semibold text-white">Agent run</span>
              </div>
              <span className="rounded-md bg-white/[0.06] px-2 py-1 font-mono text-[11px] text-zinc-400 ring-1 ring-white/10">
                {done ? "complete" : "running"}
              </span>
            </div>

            {/* Trigger */}
            <div className="mt-5 flex items-center gap-3 rounded-xl border border-dashed border-white/15 px-3.5 py-3">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#211FFC] text-white">
                <Inbox className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-zinc-400">Trigger</p>
                <p className="truncate text-sm font-medium text-white">New inquiry from your website</p>
              </div>
            </div>

            {/* Steps */}
            <ol className="relative mt-3 space-y-2">
              {/* Connector line that fills as steps finish */}
              <span className="absolute left-[1.875rem] top-4 bottom-4 w-px bg-white/10" />
              <motion.span
                className="absolute left-[1.875rem] top-4 w-px origin-top bg-gradient-to-b from-[#8F8EFF] to-emerald-400"
                style={{ bottom: "1rem" }}
                animate={{ scaleY: Math.min(shown, STEPS.length) / STEPS.length }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
              />
              {STEPS.map(({ icon: Icon, title, detail }, i) => {
                const state = i < shown ? "done" : i === shown ? "running" : "queued";
                return (
                  <li
                    key={title}
                    className={`relative flex items-center gap-3 rounded-xl px-3.5 py-3 transition-colors duration-500 ${
                      state === "running" ? "bg-white/[0.07] ring-1 ring-white/15" : ""
                    }`}
                  >
                    <span
                      className={`relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-lg ring-1 transition-colors duration-500 ${
                        state === "queued"
                          ? "bg-[#0B1030] text-zinc-500 ring-white/10"
                          : "bg-[#1a1d4d] text-white ring-white/20"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p
                        className={`text-sm font-semibold leading-snug transition-colors duration-500 ${
                          state === "queued" ? "text-zinc-500" : "text-white"
                        }`}
                      >
                        {title}
                      </p>
                      <p className="mt-0.5 text-xs leading-snug text-zinc-400">{detail}</p>
                    </div>
                    <div className="w-[4.5rem] shrink-0 flex justify-end">
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.span
                          key={state}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          transition={{ duration: 0.2 }}
                          className={`inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-medium ${
                            state === "done"
                              ? "bg-emerald-400/15 text-emerald-300"
                              : state === "running"
                                ? "bg-[#8F8EFF]/15 text-[#C9C8FF]"
                                : "text-zinc-500"
                          }`}
                        >
                          {state === "done" && <Check className="h-3 w-3" />}
                          {state === "running" && <LoaderCircle className="h-3 w-3 animate-spin" />}
                          {state === "done" ? "Done" : state === "running" ? "Working" : "Queued"}
                        </motion.span>
                      </AnimatePresence>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </motion.div>
      </motion.div>

      {/* Floating confirmation, drifts opposite the card for depth */}
      <motion.div
        style={reduce ? undefined : { x: shiftX, y: shiftY }}
        className="absolute -bottom-6 -left-4 sm:-left-10"
      >
        <AnimatePresence>
          {done && (
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
              className="flex items-center gap-3 rounded-2xl bg-white py-3 pl-3 pr-5 shadow-[0_24px_48px_-16px_rgba(6,5,90,0.6)]"
            >
              <span className="grid h-8 w-8 place-items-center rounded-full bg-emerald-500 text-white">
                <Check className="h-4 w-4" strokeWidth={3} />
              </span>
              <div>
                <p className="text-sm font-semibold text-[#0B1030]">Quote sent to your client</p>
                <p className="text-xs text-zinc-500">While you were on site</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
