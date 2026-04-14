"use client";

import { useCallback, useEffect, useState } from "react";
import type {
  DistrictState,
  StoryPerspective,
  VuetopiaSave,
} from "@/src/game/types";
import {
  appendJournal,
  defaultSave,
  loadSave,
  resetAllStoredGameState,
  saveSave,
} from "@/src/game/save";
import { getSanctumById } from "@/src/data/sanctums";
import { getBattleById } from "@/src/data/battles";
import { getNextStoryNode } from "@/src/game/flow";

export function useGameSave() {
  const [save, setSave] = useState<VuetopiaSave>(defaultSave);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate from localStorage after mount (storage is unavailable during SSR).
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional one-time client read
    setSave(loadSave());
    setHydrated(true);
  }, []);

  const persist = useCallback((next: VuetopiaSave) => {
    setSave(next);
    saveSave(next);
  }, []);

  const setDistrict = useCallback(
    (key: string, state: DistrictState) => {
      setSave((prev) => {
        const next = {
          ...prev,
          cityDistricts: { ...prev.cityDistricts, [key]: state },
        };
        saveSave(next);
        return next;
      });
    },
    [],
  );

  const setPlayerName = useCallback((name: string) => {
    setSave((prev) => {
      const next = { ...prev, playerName: name.trim() || "Visionary" };
      saveSave(next);
      return next;
    });
  }, []);

  const setStoryPerspective = useCallback((p: StoryPerspective) => {
    setSave((prev) => {
      const next = { ...prev, storyPerspective: p };
      saveSave(next);
      return next;
    });
  }, []);

  const beginJourney = useCallback(() => {
    setSave((prev) => {
      const next = {
        ...prev,
        beganJourney: true,
        currentNode: "sanctum-01",
        cityDistricts: {
          ...prev.cityDistricts,
          foundation: "active" as DistrictState,
        },
      };
      saveSave(next);
      return next;
    });
  }, []);

  const completeSanctum = useCallback(
    (sanctumId: string) => {
      const meta = getSanctumById(sanctumId);
      if (!meta) return;
      setSave((prev) => {
        if (prev.completedSanctums.includes(sanctumId)) return prev;
        const journalText = `At ${meta.locationName}, you shaped ${meta.narrativeFraming}`;
        let next: VuetopiaSave = {
          ...prev,
          completedSanctums: [...prev.completedSanctums, sanctumId],
          currentNode:
            getNextStoryNode(
              [...prev.completedSanctums, sanctumId],
              prev.completedBattles,
            ) ?? prev.currentNode,
          currentAct: meta.act,
          cityDistricts: {
            ...prev.cityDistricts,
            [meta.districtKey]: "built",
          },
        };
        next = appendJournal(next, {
          location: meta.locationName,
          concept: sanctumId,
          entryText: journalText,
        });
        saveSave(next);
        return next;
      });
    },
    [],
  );

  const completeBattle = useCallback((battleId: string) => {
    const b = getBattleById(battleId);
    if (!b) return;
    setSave((prev) => {
      if (prev.completedBattles.includes(battleId)) return prev;
      let next: VuetopiaSave = {
        ...prev,
        completedBattles: [...prev.completedBattles, battleId],
        currentNode:
          getNextStoryNode(prev.completedSanctums, [
            ...prev.completedBattles,
            battleId,
          ]) ?? prev.currentNode,
        cityDistricts: {
          ...prev.cityDistricts,
          [b.districtKey]: "built",
        },
      };
      next = appendJournal(next, {
        location: b.name,
        concept: battleId,
        entryText: b.journalOnSuccess,
      });
      if (battleId === "boss-01") {
        next.currentAct = 4;
        Object.keys(next.cityDistricts).forEach((k) => {
          next.cityDistricts[k] = "built";
        });
      }
      saveSave(next);
      return next;
    });
  }, []);

  const logChoice = useCallback(
    (nodeId: string, label: string, tone?: string) => {
      setSave((prev) => {
        const next = {
          ...prev,
          choiceHistory: [...prev.choiceHistory, { nodeId, label, tone }],
        };
        saveSave(next);
        return next;
      });
    },
    [],
  );

  const bumpElderCalls = useCallback(() => {
    setSave((prev) => {
      const next = { ...prev, elderCallsTotal: prev.elderCallsTotal + 1 };
      saveSave(next);
      return next;
    });
  }, []);

  const resetAllProgress = useCallback(() => {
    const fresh = resetAllStoredGameState();
    setSave(fresh);
  }, []);

  return {
    save,
    hydrated,
    persist,
    setPlayerName,
    setStoryPerspective,
    beginJourney,
    completeSanctum,
    completeBattle,
    setDistrict,
    logChoice,
    bumpElderCalls,
    resetAllProgress,
  };
}
