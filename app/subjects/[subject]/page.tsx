import { notFound } from "next/navigation";
import Link from "next/link";
import papersData from "@/data/papers.json";
import type { SubjectsData } from "@/lib/types";
import SubjectDetailClient from "@/components/SubjectDetailClient";

const data = papersData as SubjectsData;

export function generateStaticParams() {
  return data.subjects.map((s) => ({ subject: s.id }));
}

interface Props {
  params: Promise<{ subject: string }>;
}

export default async function SubjectPage({ params }: Props) {
  const { subject: subjectId } = await params;
  const subject = data.subjects.find((s) => s.id === subjectId);
  if (!subject) notFound();

  return <SubjectDetailClient subject={subject} />;
}
