"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { VictoryCutscene } from "@/src/components/game/VictoryCutscene";
import { getSanctumById, SANCTUMS } from "@/src/data/sanctums";

export default function VictorySanctumPage() {
  const params = useParams();
  const id = typeof params.id === "string" ? params.id : "";
  const meta = getSanctumById(id);

  if (!meta) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#0a0a10] px-6 text-center text-[var(--vt-muted)]">
        <p className="font-serif">That sanctum is not carved in the record.</p>
        <Link href="/map" className="rpg-btn-secondary mt-6 inline-block text-sm">
          Back to Map
        </Link>
      </div>
    );
  }

  const idx = SANCTUMS.findIndex((s) => s.id === id);
  const next = idx >= 0 && idx < SANCTUMS.length - 1 ? SANCTUMS[idx + 1] : null;

  return (
    <VictoryCutscene
      eyebrow="The stone yields"
      title={meta.locationName}
      body={meta.completionBeat}
      continueHref={next ? `/sanctum/${next.id}` : "/map"}
      continueLabel={next ? "Next sanctum" : "Return to Map"}
    />
  );
}
