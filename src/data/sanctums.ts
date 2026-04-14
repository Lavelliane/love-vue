export type SanctumMeta = {
  id: string;
  lessonId: string;
  act: 1 | 2 | 3;
  districtKey: string;
  locationName: string;
  narrativeFraming: string;
  /** Full-screen cutscene body after this sanctum (use \\n\\n between beats). */
  completionBeat: string;
};

/** Order matches lessons 1-9 */
export const SANCTUMS: SanctumMeta[] = [
  {
    id: "sanctum-01",
    lessonId: "lesson-01-data",
    act: 1,
    districtKey: "foundation",
    locationName: "The Foundation Stone",
    narrativeFraming:
      "Carving the city's first properties into the bedrock: memory made solid.",
    completionBeat:
      "Memory carves deeper than you meant it to. The stone keeps what you wrote.\n\nYou step back. The city beneath your feet remembers how to hold a thing whole.",
  },
  {
    id: "sanctum-02",
    lessonId: "lesson-02-vbind",
    act: 1,
    districtKey: "signmakers",
    locationName: "The Signmaker's Quarter",
    narrativeFraming:
      "Binding the city's names and colors to its living soul.",
    completionBeat:
      "Color and title find each other again. The quarter breathes like it did before the silence.\n\nThe signs do not guess. They know.",
  },
  {
    id: "sanctum-03",
    lessonId: "lesson-03-methods",
    act: 1,
    districtKey: "market",
    locationName: "The Market Gates",
    narrativeFraming: "Teaching the gates to respond when touched.",
    completionBeat:
      "The gate learns the sound of a hand. Touch becomes a promise the city can repeat.\n\nMerchants pause. Something about today feels honest.",
  },
  {
    id: "sanctum-04",
    lessonId: "lesson-04-vmodel",
    act: 2,
    districtKey: "postoffice",
    locationName: "The Post Office",
    narrativeFraming:
      "Opening a channel: what flows in, flows out.",
    completionBeat:
      "Words travel cleanly in both directions. The channel holds.\n\nYou breathe once, and the city exhales with you.",
  },
  {
    id: "sanctum-05",
    lessonId: "lesson-05-computed",
    act: 2,
    districtKey: "clocktower",
    locationName: "The Clock Tower",
    narrativeFraming:
      "A clock that always knows the right time without being told.",
    completionBeat:
      "Numbers settle into a single truth. The tower stops pretending it is lost.\n\nTime becomes a thing you can point to without flinching.",
  },
  {
    id: "sanctum-06",
    lessonId: "lesson-06-vif",
    act: 2,
    districtKey: "lanterns",
    locationName: "The Lantern District",
    narrativeFraming: "Teaching the lanterns when to shine.",
    completionBeat:
      "Light waits where it should. Darkness keeps its borders.\n\nThe district learns restraint without losing warmth.",
  },
  {
    id: "sanctum-07",
    lessonId: "lesson-07-vfor",
    act: 3,
    districtKey: "neighborhood",
    locationName: "The Neighborhood",
    narrativeFraming:
      "One blueprint that becomes a hundred homes.",
    completionBeat:
      "Many doors from one line. The pattern repeats without growing thin.\n\nHome multiplies the way longing does.",
  },
  {
    id: "sanctum-08",
    lessonId: "lesson-08-props",
    act: 3,
    districtKey: "tailors",
    locationName: "The Tailor's Shop",
    narrativeFraming: "One pattern, infinite variations.",
    completionBeat:
      "Variation without drift. Each badge knows its edge.\n\nCraft looks at you and nods once.",
  },
  {
    id: "sanctum-09",
    lessonId: "lesson-09-emit",
    act: 3,
    districtKey: "belltower",
    locationName: "The Bell Tower",
    narrativeFraming: "Giving the city a voice that reaches everywhere.",
    completionBeat:
      "The sound leaves the tower and does not break. What was closed learns how to answer.\n\nThe city listens to itself again.",
  },
];

export function getSanctumById(id: string): SanctumMeta | undefined {
  return SANCTUMS.find((s) => s.id === id);
}

export function getSanctumByLessonId(lessonId: string): SanctumMeta | undefined {
  return SANCTUMS.find((s) => s.lessonId === lessonId);
}
