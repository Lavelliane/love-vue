"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { VictoryCutscene } from "@/src/components/game/VictoryCutscene";
import { getBattleById } from "@/src/data/battles";

export default function VictoryBattlePage() {
  const params = useParams();
  const id = typeof params.id === "string" ? params.id : "";
  const b = getBattleById(id);

  if (!b) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#0a0a10] px-6 text-center text-[var(--vt-muted)]">
        <p className="font-serif">That trial is not written in the ledger.</p>
        <Link href="/map" className="rpg-btn-secondary mt-6 inline-block text-sm">
          Back to Map
        </Link>
      </div>
    );
  }

  const eyebrow = b.type === "boss" ? "The last gate" : "The trial ends";
  const continueHref = b.id === "boss-01" ? "/epilogue" : "/map";
  const continueLabel = b.id === "boss-01" ? "Epilogue" : "Return to Map";

  return (
    <VictoryCutscene
      eyebrow={eyebrow}
      title={b.name}
      body={b.victoryNarrative}
      continueHref={continueHref}
      continueLabel={continueLabel}
    />
  );
}
