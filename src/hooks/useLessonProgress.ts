"use client";

import { useCallback, useState } from "react";
import {
  loadProgress,
  saveProgress,
  type ProgressState,
} from "@/src/utils/progressStorage";

export function useLessonProgress() {
  const [state, setState] = useState<ProgressState>(() => loadProgress());

  const setCurrentLesson = useCallback((id: string) => {
    setState((prev) => {
      const next = { ...prev, currentLesson: id };
      saveProgress(next);
      return next;
    });
  }, []);

  const markLessonComplete = useCallback((id: string) => {
    setState((prev) => {
      if (prev.completedLessons.includes(id)) return prev;
      const next = {
        ...prev,
        completedLessons: [...prev.completedLessons, id],
      };
      saveProgress(next);
      return next;
    });
  }, []);

  const markChallengeComplete = useCallback((id: string) => {
    setState((prev) => {
      if (prev.completedChallenges.includes(id)) return prev;
      const next = {
        ...prev,
        completedChallenges: [...prev.completedChallenges, id],
      };
      saveProgress(next);
      return next;
    });
  }, []);

  const bumpHint = useCallback((challengeId: string) => {
    setState((prev) => {
      const n = prev.hintsUsed[challengeId] ?? 0;
      const next = {
        ...prev,
        hintsUsed: { ...prev.hintsUsed, [challengeId]: n + 1 },
      };
      saveProgress(next);
      return next;
    });
  }, []);

  return {
    progress: state,
    setCurrentLesson,
    markLessonComplete,
    markChallengeComplete,
    bumpHint,
  };
}
