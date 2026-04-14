"use client";

import { useCallback, useEffect, useState } from "react";
import {
  createDefaultProgress,
  loadProgress,
  saveProgress,
  type ProgressState,
} from "@/src/utils/progressStorage";

export function useLessonProgress() {
  const [state, setState] = useState<ProgressState>(() => createDefaultProgress());
  /** False until client has read localStorage — keeps SSR + first paint in sync (no hydration mismatch). */
  const [progressHydrated, setProgressHydrated] = useState(false);

  useEffect(() => {
    setState(loadProgress());
    setProgressHydrated(true);
  }, []);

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
        studyPoints: prev.studyPoints + 5,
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
        studyPoints: prev.studyPoints + 5,
      };
      saveProgress(next);
      return next;
    });
  }, []);

  const addStudyPoints = useCallback((amount: number) => {
    if (amount <= 0) return;
    setState((prev) => {
      const next = { ...prev, studyPoints: prev.studyPoints + amount };
      saveProgress(next);
      return next;
    });
  }, []);

  const unlockHintTier = useCallback(
    (contentKey: string, costs: [number, number, number]): boolean => {
      let ok = false;
      setState((prev) => {
        const n = prev.hintTiersUnlocked[contentKey] ?? 0;
        if (n >= 3) return prev;
        const cost = costs[n];
        if (prev.studyPoints < cost) return prev;
        ok = true;
        const next = {
          ...prev,
          studyPoints: prev.studyPoints - cost,
          hintTiersUnlocked: {
            ...prev.hintTiersUnlocked,
            [contentKey]: n + 1,
          },
        };
        saveProgress(next);
        return next;
      });
      return ok;
    },
    [],
  );

  return {
    progress: state,
    progressHydrated,
    setCurrentLesson,
    markLessonComplete,
    markChallengeComplete,
    addStudyPoints,
    unlockHintTier,
  };
}
