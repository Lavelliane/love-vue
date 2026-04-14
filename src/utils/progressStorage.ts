export const STORAGE_KEY = "vuebridge_progress";

export type ProgressState = {
  completedLessons: string[];
  completedChallenges: string[];
  /** Legacy: hint count per challenge; migrated into hintTiersUnlocked */
  hintsUsed: Record<string, number>;
  /** Per lesson id or challenge id: how many hint tiers (0–3) unlocked with insight points */
  hintTiersUnlocked: Record<string, number>;
  /** Spend to unlock hint tiers; earn by completing lab/dojo/sanctum content */
  studyPoints: number;
  currentLesson: string | null;
};

const defaultState: ProgressState = {
  completedLessons: [],
  completedChallenges: [],
  hintsUsed: {},
  hintTiersUnlocked: {},
  studyPoints: 0,
  currentLesson: "lesson-01-data",
};

/** SSR + first client paint: must match `loadProgress()` when storage is empty (no localStorage read). */
export function createDefaultProgress(): ProgressState {
  return { ...defaultState };
}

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
    let hintTiersUnlocked =
      parsed.hintTiersUnlocked && typeof parsed.hintTiersUnlocked === "object"
        ? { ...parsed.hintTiersUnlocked }
        : {};
    if (Object.keys(hintTiersUnlocked).length === 0 && parsed.hintsUsed) {
      for (const [k, v] of Object.entries(parsed.hintsUsed)) {
        if (typeof v === "number" && v > 0) {
          hintTiersUnlocked[k] = Math.min(3, v);
        }
      }
    }
    const studyPoints =
      typeof parsed.studyPoints === "number" && !Number.isNaN(parsed.studyPoints)
        ? parsed.studyPoints
        : 0;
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
      hintTiersUnlocked,
      studyPoints,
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
