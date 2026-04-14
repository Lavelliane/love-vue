"use client";

import { motion } from "framer-motion";

export type ProgressBarProps = {
  total: number;
  currentIndex: number;
  completed: Set<string> | string[];
  ids: string[];
};

export function ProgressBar({
  total,
  currentIndex,
  completed,
  ids,
}: ProgressBarProps) {
  const done = new Set(completed);

  return (
    <div className="flex items-center gap-2" role="list" aria-label="Lesson progress">
      {Array.from({ length: total }).map((_, i) => {
        const id = ids[i];
        const isDone = id ? done.has(id) : false;
        const isCurrent = i === currentIndex;
        return (
          <motion.span
            key={id ?? i}
            role="listitem"
            aria-current={isCurrent ? "step" : undefined}
            className={[
              "h-2.5 w-2.5 rounded-full border border-[var(--vt-border)] transition-colors duration-200",
              isDone
                ? "bg-[#42b883]"
                : isCurrent
                  ? "bg-[#6b3fa0]"
                  : "bg-[rgba(130,130,130,0.38)]",
            ].join(" ")}
            animate={{
              scale: isCurrent ? 1.15 : 1,
              opacity: isCurrent ? 1 : 0.7,
            }}
            transition={{ duration: 0.25 }}
          />
        );
      })}
    </div>
  );
}
