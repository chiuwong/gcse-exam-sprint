"use client";
import Link from "next/link";
import type { Subject } from "@/lib/types";
import { useProgress } from "@/hooks/useProgress";
import PaperTable from "./PaperTable";
import PortfolioChecklist from "./PortfolioChecklist";
import DrillMode from "./DrillMode";
import Trending2026 from "./Trending2026";

interface Props {
  subject: Subject;
}

export default function SubjectDetailClient({ subject }: Props) {
  const { getProgress, setStatus, setScore, setNotes, progressMap } = useProgress();

  // Collect drill questions from all papers in this subject
  const drillQuestions =
    subject.papers
      ?.flatMap((y) => y.components.flatMap((c) => c.drillQuestions ?? []))
      ?? [];

  // Compute completion stats
  const allIds =
    subject.papers?.flatMap((y) => y.components.map((c) => c.id)) ?? [];
  const done = allIds.filter((id) => progressMap[id]?.status === "completed").length;
  const notStarted = allIds.filter((id) => !progressMap[id] || progressMap[id].status === "not_started").length;
  const total = allIds.length;

  return (
    <div className="min-h-screen bg-tka-cream">
      {/* Subject hero */}
      <div className="bg-tka-navy text-white px-4 sm:px-8 py-8">
        <div className="max-w-6xl mx-auto">
          <Link
            href="/"
            className="text-tka-gold/70 hover:text-tka-gold text-sm transition-colors mb-4 inline-block"
          >
            ← Dashboard
          </Link>
          <div className="flex items-center gap-4 flex-wrap">
            <span
              className={`${subject.colorClass} text-4xl w-16 h-16 rounded-2xl
                          flex items-center justify-center shadow-lg`}
            >
              {subject.icon}
            </span>
            <div className="flex-1">
              <h1 className="text-3xl font-bold">{subject.name}</h1>
              <p className="text-white/50 mt-1">{subject.examBoard}</p>
            </div>
            {subject.type !== "art" && (
              <div className="text-right">
                <div className="text-3xl font-bold text-tka-gold tabular-nums">
                  {total > 0 ? Math.round((done / total) * 100) : 0}%
                </div>
                <div className="text-xs text-white/50">
                  {done}/{total} papers done
                </div>
              </div>
            )}
          </div>

          {/* Drill button — science subjects only */}
          {drillQuestions.length > 0 && (
            <div className="mt-6">
              <DrillMode questions={drillQuestions} />
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8">
        {subject.trending2026 && subject.trending2026.length > 0 && (
          <Trending2026 tips={subject.trending2026} />
        )}
        {subject.type === "art" && subject.portfolioItems ? (
          <PortfolioChecklist items={subject.portfolioItems} />
        ) : subject.papers ? (
          <div className="card overflow-hidden">
            <div className="px-6 py-4 border-b border-tka-navy/10">
              <h2 className="font-bold text-tka-navy">Past Paper Library</h2>
              <p className="text-sm text-gray-500 mt-0.5">
                Click a status badge to cycle: Not Started → In Progress → Completed.
                Enter your score after completing a paper.
              </p>
              {notStarted > 0 && (
                <div className="mt-3 inline-flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-800 text-xs px-3 py-1.5 rounded-lg">
                  <span>⚠</span>
                  <span>
                    <strong>{notStarted}</strong> paper{notStarted !== 1 ? "s" : ""} not yet attempted
                  </span>
                </div>
              )}
            </div>
            <PaperTable
              papers={subject.papers}
              getProgress={(id) => getProgress(id)}
              setStatus={setStatus}
              setScore={setScore}
              setNotes={setNotes}
              subjectId={subject.id}
            />
          </div>
        ) : null}
      </div>
    </div>
  );
}
