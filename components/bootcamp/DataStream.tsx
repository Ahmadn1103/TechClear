"use client";

import { motion, useReducedMotion } from "framer-motion";

// Decorative falling-line background (moved from the old homepage bootcamp section).
// Static when the visitor prefers reduced motion. Hidden from assistive tech.
export default function DataStream() {
  const reduce = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-[0.15]"
    >
      <svg width="100%" height="100%" preserveAspectRatio="none">
        {[...Array(40)].map((_, i) => {
          const x = `${(i * 13) % 100}%`;
          const width = i % 2 === 0 ? 1 : 2;
          const height = `${20 + (i % 30)}%`;

          if (reduce) {
            return (
              <rect
                key={i}
                x={x}
                y={`${(i * 7) % 80}%`}
                width={width}
                height={height}
                fill="white"
                opacity={0.35}
              />
            );
          }

          return (
            <motion.rect
              key={i}
              x={x}
              y="-20%"
              width={width}
              height={height}
              fill="white"
              animate={{ y: ["-20%", "120%"], opacity: [0, 0.8, 0] }}
              transition={{
                duration: 3 + (i % 5),
                repeat: Infinity,
                ease: "linear",
                delay: (i % 10) * 0.5,
              }}
            />
          );
        })}
      </svg>
    </div>
  );
}
