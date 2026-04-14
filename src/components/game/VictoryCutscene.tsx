"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

type Props = {
  eyebrow: string;
  title: string;
  body: string;
  continueHref: string;
  continueLabel: string;
};

/** Fixed palette so text stays readable regardless of theme `--life` / color-mix tokens. */
const C = {
  bg: "#12121a",
  eyebrow: "#a89f92",
  title: "#f7f3eb",
  body: "#d8d0c4",
  glowPurple: "rgba(162, 89, 255, 0.22)",
  glowGreen: "rgba(66, 184, 131, 0.14)",
  vignette: "rgba(0, 0, 0, 0.28)",
};

export function VictoryCutscene({
  eyebrow,
  title,
  body,
  continueHref,
  continueLabel,
}: Props) {
  const paragraphs = useMemo(
    () =>
      body
        .split(/\n\n+/)
        .map((p) => p.trim())
        .filter(Boolean),
    [body],
  );

  const [showContinue, setShowContinue] = useState(false);

  useEffect(() => {
    if (paragraphs.length > 0) return;
    const t = window.setTimeout(() => setShowContinue(true), 3800);
    return () => window.clearTimeout(t);
  }, [paragraphs.length]);

  return (
    <div
      className="relative min-h-screen overflow-hidden"
      style={{ backgroundColor: C.bg, color: C.body }}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0"
        style={{
          background: `radial-gradient(ellipse 80% 60% at 50% 38%, ${C.glowPurple} 0%, transparent 58%)`,
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 4, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0"
        style={{
          background: `radial-gradient(circle at 50% 100%, ${C.glowGreen} 0%, transparent 48%)`,
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 5.5, delay: 0.4, ease: "easeOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0"
        style={{
          background: `linear-gradient(to bottom, transparent 0%, ${C.vignette} 100%)`,
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 3, delay: 0.2 }}
      />

      <div
        className="relative z-10 mx-auto flex min-h-screen max-w-[34rem] flex-col justify-center px-6 py-20 md:max-w-[40rem] md:px-10"
        style={{ fontFamily: "var(--font-lora), Georgia, serif" }}
      >
        <motion.p
          className="mb-8 text-[11px] font-medium uppercase tracking-[0.35em]"
          style={{ color: C.eyebrow }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2.4, delay: 0.5, ease: "easeOut" }}
        >
          {eyebrow}
        </motion.p>

        <motion.h1
          className="mb-14 text-balance font-serif text-[1.65rem] font-semibold leading-snug md:text-[2rem]"
          style={{ color: C.title }}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2.8, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
        >
          {title}
        </motion.h1>

        <div className="space-y-10">
          {paragraphs.length === 0 ? (
            <motion.p
              className="font-serif text-lg leading-[1.85] md:text-xl"
              style={{ color: C.body }}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 2.6, delay: 1.8, ease: [0.22, 1, 0.36, 1] }}
            >
              {body.trim()}
            </motion.p>
          ) : (
            paragraphs.map((p, i) => (
              <motion.p
                key={i}
                className="font-serif text-lg leading-[1.85] md:text-xl"
                style={{ color: C.body }}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 2.6,
                  delay: 0.35 + i * 1.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onAnimationComplete={() => {
                  if (i !== paragraphs.length - 1) return;
                  window.setTimeout(() => setShowContinue(true), 1400);
                }}
              >
                {p}
              </motion.p>
            ))
          )}
        </div>

        <motion.div
          className="mt-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: showContinue ? 1 : 0 }}
          transition={{ duration: 2.2, ease: "easeOut" }}
        >
          {showContinue ? (
            <Link
              href={continueHref}
              className="inline-block rounded-md border-2 border-[#2d6b36] bg-[#3a7d44] px-5 py-2.5 text-sm font-semibold tracking-wide text-[#f5f0e4] shadow-[0_2px_0_#2a5232] transition hover:brightness-110"
            >
              {continueLabel}
            </Link>
          ) : (
            <span className="inline-block min-h-[44px] min-w-[120px] opacity-0" aria-hidden>
              ·
            </span>
          )}
        </motion.div>
      </div>
    </div>
  );
}
