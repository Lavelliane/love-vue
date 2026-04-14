export const STORAGE_KEY = "vuebridge_progress";

export type ProgressState = {
  completedLessons: string[];
  completedChallenges: string[];
  hintsUsed: Record<string, number>;
  currentLesson: string | null;
};

const defaultState: ProgressState = {
  completedLessons: [],
  completedChallenges: [],
  hintsUsed: {},
  currentLesson: "lesson-01-data",
};

function canUseStorage(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const k = "__lv_test__";
    window.localStorage.setItem(k, "1");
    window.localStorage.removeItem(k);
    return true;
  } catch {
    return false;
  }
}

export function loadProgress(): ProgressState {
  if (!canUseStorage()) return { ...defaultState };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultState };
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      completedLessons: Array.isArray(parsed.completedLessons)
        ? parsed.completedLessons
        : [],
      completedChallenges: Array.isArray(parsed.completedChallenges)
        ? parsed.completedChallenges
        : [],
      hintsUsed:
        parsed.hintsUsed && typeof parsed.hintsUsed === "object"
          ? parsed.hintsUsed
          : {},
      currentLesson:
        typeof parsed.currentLesson === "string"
          ? parsed.currentLesson
          : defaultState.currentLesson,
    };
  } catch {
    return { ...defaultState };
  }
}

export function saveProgress(state: ProgressState): void {
  if (!canUseStorage()) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* ignore */
  }
}

export function progressPercent(
  state: ProgressState,
  totalLessons: number,
  totalChallenges: number,
): number {
  const lc = state.completedLessons.length;
  const cc = state.completedChallenges.length;
  const max = Math.max(1, totalLessons + totalChallenges);
  return Math.round(((lc + cc) / max) * 100);
}
