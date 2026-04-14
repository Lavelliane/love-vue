"use client";

import type { CSSProperties } from "react";
import { motion } from "framer-motion";

export type VuePreviewProps = {
  html: string;
  errorMessage: string | null;
};

const previewWellStyle: CSSProperties = {
  background: "var(--vt-preview-bg)",
  imageRendering: "auto",
};

export function VuePreview({ html, errorMessage }: VuePreviewProps) {
  return (
    <div className="relative flex min-h-[280px] flex-1 flex-col overflow-hidden rounded-lg border-2 border-[var(--vt-border-wood)] bg-[var(--vt-surface-muted)]">
      <div
        className="border-b-2 border-[var(--vt-border-strong)] px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-[var(--vt-muted)]"
        style={{
          fontFamily: "var(--font-jetbrains), monospace",
          textShadow: "0 1px 0 rgba(255,255,255,0.35)",
        }}
      >
        Live preview
      </div>
      <div className="relative flex-1 overflow-hidden p-2" style={previewWellStyle}>
        <motion.div
          key={html.slice(0, 120)}
          initial={{ opacity: 0.85 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
          className="h-full min-h-[240px] w-full overflow-auto rounded-sm p-1"
          style={{
            boxShadow: "inset 0 0 0 2px rgba(0,0,0,0.12)",
          }}
        >
          <iframe
            title="Vue preview"
            className="h-full w-full min-h-[220px] rounded-sm border-0 bg-[#fafafa]"
            sandbox="allow-scripts"
            srcDoc={html}
          />
        </motion.div>
        {errorMessage ? (
          <div
            className="absolute inset-x-2 bottom-2 rounded-md border-2 border-[var(--vt-error-banner-border)] bg-[var(--vt-error-banner-bg)] p-3 text-sm text-[var(--text-primary)] shadow-lg backdrop-blur-sm"
            role="alert"
          >
            <p className="font-semibold text-[var(--accent-warning)]">
              Preview pause
            </p>
            <p className="mt-1 text-[var(--text-muted)]">{errorMessage}</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
