"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { VictoryCutscene } from "@/src/components/game/VictoryCutscene";
import { challenges, getChallengeById } from "@/src/data/challenges";

export default function VictoryChallengePage() {
  const params = useParams();
  const id = typeof params.id === "string" ? params.id : "";
  const c = getChallengeById(id);

  if (!c) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#0a0a10] px-6 text-center text-[var(--vt-muted)]">
        <p className="font-serif">That challenge is not in the city&apos;s memory.</p>
        <Link href="/dojo" className="rpg-btn-secondary mt-6 inline-block text-sm">
          Back to Dojo
        </Link>
      </div>
    );
  }

  const idx = challenges.findIndex((x) => x.id === id);
  const next = idx >= 0 && idx < challenges.length - 1 ? challenges[idx + 1] : null;

  return (
    <VictoryCutscene
      eyebrow="The city remembers"
      title={c.title}
      body={c.victoryCutscene}
      continueHref={next ? `/dojo/${next.id}` : "/dojo"}
      continueLabel={next ? "Next challenge" : "Back to Dojo"}
    />
  );
}
