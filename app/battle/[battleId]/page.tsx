import { notFound } from "next/navigation";
import { getBattleById } from "@/src/data/battles";
import { BattleRoom } from "@/src/components/BattleRoom";

type Props = { params: Promise<{ battleId: string }> };

export default async function BattlePage(props: Props) {
  const { battleId } = await props.params;
  if (!getBattleById(battleId)) notFound();
  return <BattleRoom key={battleId} battleId={battleId} />;
}
