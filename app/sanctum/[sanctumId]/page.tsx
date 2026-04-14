import { notFound } from "next/navigation";
import { getSanctumById } from "@/src/data/sanctums";
import { SanctumRoom } from "@/src/components/SanctumRoom";

type Props = { params: Promise<{ sanctumId: string }> };

export default async function SanctumPage(props: Props) {
  const { sanctumId } = await props.params;
  if (!getSanctumById(sanctumId)) notFound();
  return <SanctumRoom key={sanctumId} sanctumId={sanctumId} />;
}
