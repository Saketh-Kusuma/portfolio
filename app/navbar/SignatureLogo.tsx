"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const PATH_D =
  "M120 16 C82 22 48 48 54 64 C60 80 134 90 130 112 C126 134 48 154 26 144 C14 138 42 90 64 92 C86 94 106 134 128 156";

/** Persists across client-side navigations so the draw animation plays only on full load/refresh. */
let hasPlayedSignature = false;

/** Animated cursive "s" monogram that draws itself once on initial load/refresh. */
export default function SignatureLogo() {
  const shouldReduceMotion = useReducedMotion();
  const [animateOnMount] = useState(() => !hasPlayedSignature);
  const shouldAnimate = animateOnMount && !shouldReduceMotion;

  return (
    <motion.span
      whileTap={shouldReduceMotion ? undefined : { scale: 0.9 }}
      transition={{ type: "spring", stiffness: 300, damping: 15 }}
      className="inline-flex shrink-0 items-center justify-center"
    >
      <svg
        viewBox="12 8 128 156"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="block h-7 w-auto sm:h-8 text-primary"
      >
        <motion.path
          d={PATH_D}
          stroke="currentColor"
          strokeWidth={13}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={
            shouldAnimate
              ? { pathLength: 0, opacity: 0 }
              : { pathLength: 1, opacity: 1 }
          }
          animate={{ pathLength: 1, opacity: 1 }}
          transition={
            shouldAnimate
              ? {
                  pathLength: { duration: 2, ease: [0.25, 0.46, 0.45, 0.94] },
                  opacity: { duration: 0.15 },
                }
              : { duration: 0 }
          }
          onAnimationComplete={() => {
            hasPlayedSignature = true;
          }}
        />
      </svg>
    </motion.span>
  );
}
