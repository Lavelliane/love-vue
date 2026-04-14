import { notFound } from "next/navigation";
import { getChallengeById } from "@/src/data/challenges";
import { ChallengeRoom } from "@/src/components/ChallengeRoom";

type Props = { params: Promise<{ challengeId: string }> };

export default async function DojoChallengePage(props: Props) {
  const { challengeId } = await props.params;
  if (!getChallengeById(challengeId)) notFound();
  return <ChallengeRoom key={challengeId} challengeId={challengeId} />;
}
