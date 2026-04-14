import type { StoryPerspective } from "@/src/game/types";

/** Protagonist as him or her; the distant beloved stays “she / her / her face” in copy. */
export function protagonistVoice(p: StoryPerspective) {
  return p === "him"
    ? {
        subj: "he",
        Subj: "He",
        obj: "him",
        pos: "his",
        refl: "himself",
        label: "as him",
      }
    : {
        subj: "she",
        Subj: "She",
        obj: "her",
        pos: "her",
        refl: "herself",
        label: "as her",
      };
}

/** Replace {subj}, {Subj}, {obj}, {pos}, {refl} in templates. */
export function formatStory(tpl: string, p: StoryPerspective): string {
  const v = protagonistVoice(p);
  return tpl
    .replace(/\{subj\}/g, v.subj)
    .replace(/\{Subj\}/g, v.Subj)
    .replace(/\{obj\}/g, v.obj)
    .replace(/\{pos\}/g, v.pos)
    .replace(/\{refl\}/g, v.refl);
}
