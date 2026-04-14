export type DistrictState = "fog" | "active" | "built";

export type JournalEntry = {
  timestamp: string;
  location: string;
  concept: string;
  entryText: string;
};

export type ChoiceLog = {
  nodeId: string;
  label: string;
  tone?: string;
};

/** Who the player walks the story as (protagonist); the beloved stays “she” in narration. */
export type StoryPerspective = "him" | "her";

export type VuetopiaSave = {
  playerName: string;
  /** Chosen on the title screen before the prologue; null until set. */
  storyPerspective: StoryPerspective | null;
  currentAct: 1 | 2 | 3 | 4;
  currentNode: string;
  completedSanctums: string[];
  completedBattles: string[];
  cityDistricts: Record<string, DistrictState>;
  journal: JournalEntry[];
  elderCallsTotal: number;
  choiceHistory: ChoiceLog[];
  /** prologue finished */
  beganJourney: boolean;
};

export const DISTRICT_KEYS = [
  "foundation",
  "signmakers",
  "market",
  "postoffice",
  "clocktower",
  "lanterns",
  "neighborhood",
  "tailors",
  "belltower",
  "architect", // boss arena / finale
] as const;
