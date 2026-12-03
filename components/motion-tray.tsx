"use client";

import { LazyMotion, domAnimation, m, MotionConfig } from "motion/react";
import type { ReactNode } from "react";

export default function MotionTray({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation}>
        <m.aside className="compare-tray" aria-label="Comparison selection"
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .18 }}>
          {children}
        </m.aside>
      </LazyMotion>
    </MotionConfig>
  );
}
