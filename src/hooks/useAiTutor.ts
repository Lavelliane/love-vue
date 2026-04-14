"use client";

import { useCallback, useState } from "react";

export type TutorMode = "bridge" | "lab" | "dojo";

export type ChatMessage = { role: "user" | "assistant"; content: string };

export function useAiTutor(
  lessonTitle: string,
  concept: string,
  mode: TutorMode,
) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const clear = useCallback(() => {
    setMessages([]);
    setError(null);
  }, []);

  const send = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      setError(null);
      setLoading(true);
      const userMsg: ChatMessage = { role: "user", content: trimmed };
      setMessages((prev) => [...prev, userMsg]);
      try {
        const history = [...messages, userMsg];
        const res = await fetch("/api/tutor", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            kind: "tutor",
            lessonTitle,
            concept,
            mode,
            messages: history,
          }),
        });
        if (!res.ok) {
          const errText = await res.text();
          throw new Error(errText || "Request failed");
        }
        const reply = await res.text();
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: reply },
        ]);
      } catch (e) {
        setError(
          e instanceof Error ? e.message : "Tutor is unavailable right now.",
        );
        setMessages((prev) => prev.slice(0, -1));
      } finally {
        setLoading(false);
      }
    },
    [messages, lessonTitle, concept, mode],
  );

  return { messages, loading, error, send, clear };
}

export async function fetchExplainChange(payload: {
  diff?: string;
  lessonTitle: string;
  concept: string;
  previousCode?: string;
  currentCode?: string;
}): Promise<string> {
  const res = await fetch("/api/tutor", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      kind: "explain",
      ...payload,
    }),
  });
  if (!res.ok) throw new Error("Explain failed");
  return res.text();
}
