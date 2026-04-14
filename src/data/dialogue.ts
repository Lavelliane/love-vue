import type { StoryPerspective } from "@/src/game/types";
import { formatStory } from "@/src/story/voice";

export type DialogueChoice = {
  label: string;
  next: string;
  tone?: string;
};

export type DialogueNode = {
  id: string;
  speaker: string | null;
  /** May include {subj} {Subj} {obj} {pos} {refl} for protagonist voice. */
  textTemplate: string;
  effect: "typewriter" | "instant" | "fadeIn";
  delay: number;
  next: string | null;
  choices: DialogueChoice[] | null;
};

const dialogueNodesRaw: Record<string, DialogueNode> = {
  "prologue-01": {
    id: "prologue-01",
    speaker: null,
    textTemplate:
      "The city is far from the last place you saw her face. Miles sit between you and that doorway, but you still search for her in every crowd, wrong glance after wrong glance, because hope is stubborn and the heart does not know how to clock out.",
    effect: "typewriter",
    delay: 0,
    next: "prologue-02",
    choices: null,
  },
  "prologue-02": {
    id: "prologue-02",
    speaker: null,
    textTemplate:
      "They call the ones who keep walking Visionaries. It is not pride. It is longing, the patient kind that outlasts time zones and sleeps in the same room as the wrong city, waiting for a message that says she is still there.",
    effect: "typewriter",
    delay: 0,
    next: "prologue-03",
    choices: null,
  },
  "prologue-03": {
    id: "prologue-03",
    speaker: "ELDER",
    textTemplate:
      "I have watched the fog a long time. When you are ready, we will meet in plain sight. Until then, walk slowly. The foundation keeps faith with anyone who stays. {Subj} is not alone in this, even when {subj} feels alone.",
    effect: "typewriter",
    delay: 0,
    next: "prologue-04",
    choices: null,
  },
  "prologue-04": {
    id: "prologue-04",
    speaker: null,
    textTemplate:
      "Name yourself, Visionary. The city wants to say your name back across the distance.",
    effect: "instant",
    delay: 0,
    next: null,
    choices: null,
  },
};

export function getDialogueText(
  id: string,
  perspective: StoryPerspective,
): string {
  const node = dialogueNodesRaw[id];
  if (!node) return "";
  return formatStory(node.textTemplate, perspective);
}

export function getDialogueNode(id: string): DialogueNode | undefined {
  return dialogueNodesRaw[id];
}
