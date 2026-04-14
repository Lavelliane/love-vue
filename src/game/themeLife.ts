import type { VuetopiaSave } from "./types";

/**
 * 0 = monochrome (film still); 1 = full warmth and color.
 * Driven by story progress so the site “wakes up” as they go.
 */
export function lifeFromSave(save: VuetopiaSave): number {
  const sanctums = save.completedSanctums?.length ?? 0;
  const battles = save.completedBattles?.length ?? 0;
  const built = Object.values(save.cityDistricts ?? {}).filter((s) => s === "built")
    .length;

  let raw = 0;
  if (save.beganJourney) raw += 0.06;
  raw += sanctums * 0.1;
  raw += battles * 0.12;
  raw += built * 0.035;
  if (save.completedBattles?.includes("boss-01")) raw += 0.1;

  const linear = Math.min(1, raw);
  // Mid-game should read clearly as “warming”; late game saturates toward full palette.
  return Math.min(1, Math.pow(linear, 0.85));
}
