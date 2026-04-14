"use client";

import { useCallback, useState } from "react";
import type { ChatMessage } from "@/src/hooks/useAiTutor";
import type { StoryPerspective } from "@/src/game/types";

export type ElderMode = "sanctum" | "miniboss" | "boss";

export function useElder(
  playerName: string,
  location: string,
  concept: string,
  mode: ElderMode,
  storyPerspective?: StoryPerspective | null,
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
            voice: "elder",
            playerName,
            location,
            lessonTitle: location,
            concept,
            mode,
            storyPerspective: storyPerspective ?? undefined,
            messages: history,
          }),
        });
        if (!res.ok) {
          const errText = await res.text();
          throw new Error(errText || "Request failed");
        }
        const reply = await res.text();
        setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
      } catch (e) {
        setError(
          e instanceof Error ? e.message : "The Elder is silent for now.",
        );
        setMessages((prev) => prev.slice(0, -1));
      } finally {
        setLoading(false);
      }
    },
    [messages, playerName, location, concept, mode, storyPerspective],
  );

  return { messages, loading, error, send, clear };
}
