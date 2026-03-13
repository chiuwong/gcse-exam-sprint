"use client";
import type { Subject } from "@/lib/types";
import SubjectCard from "./SubjectCard";
import { useProgress } from "@/hooks/useProgress";

interface Props {
  subjects: Subject[];
}

export default function SubjectGridClient({ subjects }: Props) {
  const { progressMap } = useProgress();

  // Overall stats
  const allIds = subjects
    .filter((s) => s.type === "paper")
    .flatMap((s) => s.papers?.flatMap((y) => y.components.map((c) => c.id)) ?? []);
  const totalPapers = allIds.length;
  const donePapers = allIds.filter((id) => progressMap[id]?.status === "completed").length;
  const inProgressPapers = allIds.filter((id) => progressMap[id]?.status === "in_progress").length;

  return (
    <>
      {/* Stats bar */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: "Total Papers", value: totalPapers, color: "text-tka-navy" },
          { label: "Completed", value: donePapers, color: "text-green-600" },
          { label: "In Progress", value: inProgressPapers, color: "text-amber-600" },
        ].map(({ label, value, color }) => (
          <div key={label} className="card p-4 text-center">
            <div className={`text-3xl font-bold tabular-nums ${color}`}>{value}</div>
            <div className="text-xs text-gray-400 mt-1">{label}</div>
          </div>
        ))}
      </div>

      {/* Subject grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {subjects.map((subject) => (
          <SubjectCard
            key={subject.id}
            subject={subject}
            progressMap={progressMap}
          />
        ))}
      </div>
    </>
  );
}
