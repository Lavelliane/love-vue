import { getBattleById } from "@/src/data/battles";
import { getSanctumById } from "@/src/data/sanctums";
import type {
  DistrictState,
  JournalEntry,
  StoryPerspective,
  VuetopiaSave,
} from "./types";
import { DISTRICT_KEYS } from "./types";
import { isBattleId, STORY_NODES } from "./flow";

const STORY_ORDER: Map<string, number> = new Map(
  STORY_NODES.map((id, i) => [id, i]),
);

function sortByStoryOrder(ids: string[]): string[] {
  return [...ids].sort(
    (a, b) => (STORY_ORDER.get(a) ?? 999) - (STORY_ORDER.get(b) ?? 999),
  );
}

/**
 * If journal credits a sanctum/battle but the completion list missed it (e.g. nav
 * raced the React save), merge from journal once on load.
 */
function healProgressFromJournal(save: VuetopiaSave): VuetopiaSave {
  const s = new Set(save.completedSanctums);
  const b = new Set(save.completedBattles);
  for (const e of save.journal ?? []) {
    const c = e.concept;
    if (c.startsWith("sanctum-") && getSanctumById(c)) s.add(c);
    if (isBattleId(c) && getBattleById(c)) b.add(c);
  }
  const sanctums = sortByStoryOrder([...s]);
  const battles = sortByStoryOrder([...b]);
  const same =
    sanctums.length === save.completedSanctums.length &&
    battles.length === save.completedBattles.length &&
    sanctums.every((id, i) => id === save.completedSanctums[i]) &&
    battles.every((id, i) => id === save.completedBattles[i]);
  if (same) return save;
  const next = { ...save, completedSanctums: sanctums, completedBattles: battles };
  saveSave(next);
  return next;
}

export const SAVE_KEY = "vuetopia_save";
/** Fired on `window` after any successful `saveSave` so theme can resync from disk. */
export const VUETOPIA_SAVE_EVENT = "vuetopia-save";
const LEGACY_KEY = "vuebridge_progress";

const emptyDistricts = (): Record<string, DistrictState> => {
  const o: Record<string, DistrictState> = {};
  for (const k of DISTRICT_KEYS) {
    o[k] = "fog";
  }
  return o;
};

export const defaultSave = (): VuetopiaSave => ({
  playerName: "",
  storyPerspective: null,
  currentAct: 1,
  currentNode: "sanctum-01",
  completedSanctums: [],
  completedBattles: [],
  cityDistricts: emptyDistricts(),
  journal: [],
  elderCallsTotal: 0,
  choiceHistory: [],
  beganJourney: false,
});

function canUseStorage(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const k = "__vt_test__";
    window.localStorage.setItem(k, "1");
    window.localStorage.removeItem(k);
    return true;
  } catch {
    return false;
  }
}

function migrateFromLegacy(raw: string): Partial<VuetopiaSave> | null {
  try {
    const old = JSON.parse(raw) as {
      completedLessons?: string[];
      completedChallenges?: string[];
    };
    const lessonToSanctum: Record<string, string> = {
      "lesson-01-data": "sanctum-01",
      "lesson-02-vbind": "sanctum-02",
      "lesson-03-methods": "sanctum-03",
      "lesson-04-vmodel": "sanctum-04",
      "lesson-05-computed": "sanctum-05",
      "lesson-06-vif": "sanctum-06",
      "lesson-07-vfor": "sanctum-07",
      "lesson-08-props": "sanctum-08",
      "lesson-09-emit": "sanctum-09",
    };
    const completedSanctums =
      old.completedLessons?.map((l) => lessonToSanctum[l]).filter(Boolean) ??
      [];
    const battleMap: Record<string, string> = {
      "bug-01": "miniboss-01",
      "blank-02": "miniboss-02",
      "spec-02": "boss-01",
    };
    const completedBattles =
      old.completedChallenges
        ?.map((c) => battleMap[c])
        .filter((x): x is string => Boolean(x)) ?? [];
    if (completedSanctums.length === 0 && completedBattles.length === 0)
      return null;
    return {
      completedSanctums: [...new Set(completedSanctums)],
      completedBattles: [...new Set(completedBattles)],
      beganJourney: completedSanctums.length > 0,
    };
  } catch {
    return null;
  }
}

export function loadSave(): VuetopiaSave {
  if (!canUseStorage()) return defaultSave();
  try {
    const raw = window.localStorage.getItem(SAVE_KEY);
    if (!raw) {
      const legacy = window.localStorage.getItem(LEGACY_KEY);
      if (legacy) {
        const m = migrateFromLegacy(legacy);
        if (m) {
          const merged = { ...defaultSave(), ...m, playerName: "" };
          saveSave(merged);
          return healProgressFromJournal(merged);
        }
      }
      return defaultSave();
    }
    const parsed = JSON.parse(raw) as Partial<VuetopiaSave>;
    const base = defaultSave();
    const migratedPerspective: StoryPerspective | null =
      parsed.storyPerspective === "him" || parsed.storyPerspective === "her"
        ? parsed.storyPerspective
        : parsed.beganJourney
          ? "her"
          : null;
    const merged: VuetopiaSave = {
      ...base,
      ...parsed,
      storyPerspective: migratedPerspective,
      cityDistricts: { ...emptyDistricts(), ...parsed.cityDistricts },
    };
    return healProgressFromJournal(merged);
  } catch {
    return defaultSave();
  }
}

export function saveSave(state: VuetopiaSave): void {
  if (!canUseStorage()) return;
  try {
    window.localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    window.dispatchEvent(new Event(VUETOPIA_SAVE_EVENT));
  } catch {
    /* ignore */
  }
}

/** Clears main story save and lab/dojo progress (shared legacy key). */
export function resetAllStoredGameState(): VuetopiaSave {
  const fresh = defaultSave();
  saveSave(fresh);
  if (typeof window !== "undefined") {
    try {
      window.localStorage.removeItem(LEGACY_KEY);
    } catch {
      /* ignore */
    }
  }
  return fresh;
}

export function appendJournal(state: VuetopiaSave, entry: Omit<JournalEntry, "timestamp">): VuetopiaSave {
  const full: JournalEntry = {
    ...entry,
    timestamp: new Date().toISOString(),
  };
  return { ...state, journal: [...state.journal, full] };
}
