"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  text: string;
  speedMs?: number;
  onComplete?: () => void;
  className?: string;
};

/** Remount when `text` changes so `shown` resets without setState-in-effect. */
export function TypewriterText(props: Props) {
  return <TypewriterTextInner key={props.text} {...props} />;
}

function TypewriterTextInner({
  text,
  speedMs = 22,
  onComplete,
  className = "",
}: Props) {
  const [shown, setShown] = useState(0);
  const doneRef = useRef(onComplete);

  useEffect(() => {
    doneRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (!text.length) {
      doneRef.current?.();
      return;
    }
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setShown(i);
      if (i >= text.length) {
        window.clearInterval(id);
        doneRef.current?.();
      }
    }, speedMs);
    return () => window.clearInterval(id);
  }, [text, speedMs]);

  return (
    <p
      className={`font-serif leading-relaxed text-[var(--vt-text)] ${className}`}
      style={{ fontFamily: "var(--font-lora), Georgia, serif" }}
    >
      {text.slice(0, shown)}
      {shown < text.length ? (
        <span
          className="animate-pulse"
          style={{ color: "var(--vt-cursor)" }}
        >
          ▍
        </span>
      ) : null}
    </p>
  );
}
