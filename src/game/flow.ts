/** Linear story progression: sanctum IDs and battle IDs */
export const STORY_NODES = [
  "sanctum-01",
  "sanctum-02",
  "miniboss-01",
  "sanctum-03",
  "sanctum-04",
  "sanctum-05",
  "miniboss-02",
  "sanctum-06",
  "sanctum-07",
  "sanctum-08",
  "sanctum-09",
  "boss-01",
] as const;

export type StoryNodeId = (typeof STORY_NODES)[number];

export function isSanctumId(id: string): boolean {
  return id.startsWith("sanctum-");
}

export function isBattleId(id: string): boolean {
  return id.startsWith("miniboss-") || id === "boss-01";
}

export function getNodeIndex(nodeId: string): number {
  return STORY_NODES.indexOf(nodeId as StoryNodeId);
}

/** Whether the player may navigate to this node (sequential unlock) */
export function isNodeUnlocked(
  nodeId: string,
  completedSanctums: string[],
  completedBattles: string[],
): boolean {
  const idx = getNodeIndex(nodeId);
  if (idx < 0) return false;
  if (idx === 0) return true;
  const prev = STORY_NODES[idx - 1];
  if (isSanctumId(prev)) return completedSanctums.includes(prev);
  return completedBattles.includes(prev);
}

export function getNextStoryNode(
  completedSanctums: string[],
  completedBattles: string[],
): string | null {
  for (const id of STORY_NODES) {
    const done =
      (isSanctumId(id) && completedSanctums.includes(id)) ||
      (isBattleId(id) && completedBattles.includes(id));
    if (!done) return id;
  }
  return null;
}
