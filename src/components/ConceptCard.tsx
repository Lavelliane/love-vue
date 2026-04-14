"use client";

import { motion } from "framer-motion";

export type ConceptCardProps = {
  figmaLabel: string;
  vueLabel: string;
  active: boolean;
  onHover: (on: boolean) => void;
  onToggle: () => void;
  expanded: boolean;
  children?: React.ReactNode;
};

export function ConceptCard({
  figmaLabel,
  vueLabel,
  active,
  onHover,
  onToggle,
  expanded,
  children,
}: ConceptCardProps) {
  return (
    <motion.article
      layout
      onHoverStart={() => onHover(true)}
      onHoverEnd={() => onHover(false)}
      className={`rounded-xl border bg-[var(--bg-surface)] p-4 transition-colors ${
        active || expanded
          ? "border-[var(--accent-vue)] shadow-[0_0_0_1px_rgba(66,184,131,0.4)]"
          : "border-[var(--border)]"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full flex-col gap-3 text-left sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <p className="text-xs uppercase tracking-wide text-[var(--accent-figma)]">
            Figma world
          </p>
          <p className="text-base font-semibold text-[var(--text-primary)]">{figmaLabel}</p>
        </div>
        <div className="hidden text-[var(--text-muted)] sm:block">↔</div>
        <div>
          <p className="text-xs uppercase tracking-wide text-[var(--accent-vue)]">
            Vue world
          </p>
          <p className="font-mono text-sm text-[var(--text-primary)]">{vueLabel}</p>
        </div>
      </button>
      <AnimateHeight visible={expanded}>{children}</AnimateHeight>
    </motion.article>
  );
}

function AnimateHeight({
  visible,
  children,
}: {
  visible: boolean;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={false}
      animate={{ height: visible ? "auto" : 0, opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.25 }}
      className="overflow-hidden"
    >
      {visible ? <div className="mt-4 border-t border-[var(--border)] pt-4">{children}</div> : null}
    </motion.div>
  );
}
