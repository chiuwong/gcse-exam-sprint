"use client";
import Link from "next/link";
import type { Subject } from "@/lib/types";
import type { ProgressMap } from "@/lib/types";

interface Props {
  subject: Subject;
  progressMap: ProgressMap;
}

export default function SubjectCard({ subject, progressMap }: Props) {
  const allPaperIds =
    subject.papers?.flatMap((y) => y.components.map((c) => c.id)) ?? [];
  const total = allPaperIds.length;
  const completed = allPaperIds.filter(
    (id) => progressMap[id]?.status === "completed"
  ).length;
  const inProgress = allPaperIds.filter(
    (id) => progressMap[id]?.status === "in_progress"
  ).length;

  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

  // Art uses portfolio items
  const artTotal = subject.portfolioItems?.length ?? 0;
  const artDone = subject.portfolioItems?.filter((i) => i.completed).length ?? 0;
  const artPct = artTotal > 0 ? Math.round((artDone / artTotal) * 100) : 0;

  const displayPct = subject.type === "art" ? artPct : pct;
  const displayDone = subject.type === "art" ? artDone : completed;
  const displayTotal = subject.type === "art" ? artTotal : total;

  return (
    <Link
      href={`/subjects/${subject.id}`}
      className="card p-5 flex flex-col gap-3 hover:shadow-md hover:-translate-y-0.5
                 transition-all duration-200 group cursor-pointer"
    >
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <span
            className={`${subject.colorClass} text-white text-2xl w-12 h-12 rounded-xl
                        flex items-center justify-center shadow-sm`}
          >
            {subject.icon}
          </span>
          <div>
            <div className="font-bold text-tka-navy group-hover:text-tka-navy-light transition-colors">
              {subject.name}
            </div>
            <div className="text-xs text-gray-400">{subject.examBoard}</div>
          </div>
        </div>
        <span className="text-xs text-gray-400 mt-1">
          {subject.type === "art" ? "Portfolio" : `${displayTotal} papers`}
        </span>
      </div>

      {/* Progress bar */}
      <div>
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          <span>
            {displayDone}/{displayTotal}{" "}
            {subject.type === "art" ? "tasks" : "completed"}
          </span>
          <span className="font-semibold text-tka-navy">{displayPct}%</span>
        </div>
        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500
              ${displayPct === 100 ? "bg-green-500" : "bg-tka-gold"}`}
            style={{ width: `${displayPct}%` }}
          />
        </div>
      </div>

      {/* Badges */}
      {subject.type !== "art" && (
        <div className="flex gap-2">
          {completed > 0 && (
            <span className="text-xs bg-green-50 text-green-700 px-2 py-0.5 rounded-full">
              ✓ {completed} done
            </span>
          )}
          {inProgress > 0 && (
            <span className="text-xs bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full">
              ⏳ {inProgress} in progress
            </span>
          )}
        </div>
      )}
    </Link>
  );
}
