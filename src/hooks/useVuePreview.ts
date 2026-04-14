"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { buildSandbox } from "@/src/utils/sandboxBuilder";

export type PreviewStatus = "idle" | "ready" | "error";

export function useVuePreview(code: string, debounceMs = 400) {
  const [html, setHtml] = useState("");
  const [status, setStatus] = useState<PreviewStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const rebuild = useCallback((next: string) => {
    setHtml(buildSandbox(next));
    setStatus("idle");
    setErrorMessage(null);
  }, []);

  useEffect(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      rebuild(code);
    }, debounceMs);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [code, debounceMs, rebuild]);

  const onIframeMessage = useCallback((ev: MessageEvent) => {
    const data = ev.data as { type?: string; source?: string; message?: string };
    if (data?.source !== "love-vue-preview" || !data?.type) return;
    if (data.type === "vue-preview-ready") {
      setStatus("ready");
      setErrorMessage(null);
    }
    if (data.type === "vue-preview-error") {
      setStatus("error");
      setErrorMessage(data.message || "Preview error");
    }
  }, []);

  useEffect(() => {
    window.addEventListener("message", onIframeMessage);
    return () => window.removeEventListener("message", onIframeMessage);
  }, [onIframeMessage]);

  return { html, status, errorMessage, rebuild };
}
