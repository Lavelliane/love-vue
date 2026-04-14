"use client";

import type { ReactNode } from "react";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { loadSave, VUETOPIA_SAVE_EVENT } from "@/src/game/save";
import { lifeFromSave } from "@/src/game/themeLife";

/**
 * `--life` must track **persisted** progress. A separate `useGameSave()` instance
 * would stay stale when another screen saves, so we always derive from `loadSave()`
 * and listen for save events + navigation.
 */
function applyLifeFromStorage() {
  const t = lifeFromSave(loadSave());
  document.documentElement.style.setProperty("--life", String(t));
  document.documentElement.setAttribute(
    "data-life-step",
    String(Math.min(10, Math.floor(t * 10))),
  );
  document.documentElement.classList.toggle("life-high", t >= 0.42);
  document.documentElement.classList.toggle("life-full", t >= 0.82);
}

export function ThemeLifeProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    const sync = () => applyLifeFromStorage();
    sync();

    window.addEventListener(VUETOPIA_SAVE_EVENT, sync);
    window.addEventListener("focus", sync);
    window.addEventListener("pageshow", sync);

    return () => {
      window.removeEventListener(VUETOPIA_SAVE_EVENT, sync);
      window.removeEventListener("focus", sync);
      window.removeEventListener("pageshow", sync);
    };
  }, [pathname]);

  return <>{children}</>;
}
