import { notFound } from "next/navigation";
import { getLessonById } from "@/src/data/lessons";
import { LabRoom } from "@/src/components/LabRoom";

type Props = { params: Promise<{ lessonId: string }> };

export default async function LabLessonPage(props: Props) {
  const { lessonId } = await props.params;
  if (!getLessonById(lessonId)) notFound();
  return <LabRoom key={lessonId} lessonId={lessonId} />;
}
