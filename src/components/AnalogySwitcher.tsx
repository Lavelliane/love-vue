"use client";

import { motion } from "framer-motion";

export type AnalogySwitcherProps = {
  active: boolean;
};

/** Decorative connector between columns; animates when a row is hovered */
export function AnalogySwitcher({ active }: AnalogySwitcherProps) {
  return (
    <div className="relative flex h-8 w-full items-center justify-center sm:h-full sm:w-10 sm:flex-col">
      <motion.div
        className="h-0.5 w-full rounded bg-gradient-to-r from-[var(--accent-figma)] to-[var(--accent-vue)] sm:h-full sm:w-0.5 sm:bg-gradient-to-b"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: active ? 1 : 0.2 }}
        transition={{ duration: 0.25 }}
      />
      <motion.span
        aria-hidden
        className="absolute h-2 w-2 rounded-full bg-[var(--accent-vue)]"
        animate={{ opacity: active ? 1 : 0.3, scale: active ? 1.2 : 1 }}
        transition={{ duration: 0.2 }}
      />
    </div>
  );
}
