"use client";
import Link from "next/link";
import { useState } from "react";
import type { YearEntry, PaperComponent } from "@/lib/types";
import ConfidenceToggle from "./ConfidenceToggle";
import type { PaperStatus } from "@/lib/types";

interface Props {
  papers: YearEntry[];
  getProgress: (id: string) => { status: PaperStatus; score: number | null; notes: string };
  setStatus: (id: string, status: PaperStatus) => void;
  setScore: (id: string, score: number | null) => void;
  setNotes: (id: string, notes: string) => void;
  subjectId: string;
}

function ScoreCell({
  component,
  score,
  onChange,
}: {
  component: PaperComponent;
  score: number | null;
  onChange: (v: number | null) => void;
}) {
  return (
    <div className="flex items-center gap-1">
      <input
        type="number"
        min={0}
        max={component.maxScore}
        value={score ?? ""}
        placeholder="—"
        onChange={(e) => {
          const v = e.target.value === "" ? null : Number(e.target.value);
          onChange(v === null ? null : Math.min(v, component.maxScore));
        }}
        className="w-16 text-right text-sm border border-gray-200 rounded px-2 py-1
                   focus:outline-none focus:ring-2 focus:ring-tka-gold/50"
      />
      <span className="text-gray-400 text-xs">/ {component.maxScore}</span>
      {score !== null && (
        <span
          className={`text-xs font-semibold ml-1 ${
            score / component.maxScore >= 0.7
              ? "text-green-600"
              : score / component.maxScore >= 0.5
              ? "text-amber-600"
              : "text-red-500"
          }`}
        >
          ({Math.round((score / component.maxScore) * 100)}%)
        </span>
      )}
    </div>
  );
}

export default function PaperTable({ papers, getProgress, setStatus, setScore, setNotes, subjectId }: Props) {
  const [expandedNotes, setExpandedNotes] = useState<Record<string, boolean>>({});

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-tka-navy/10 text-tka-navy/60 text-xs uppercase tracking-wide">
            <th className="py-3 px-4 text-left">Year</th>
            <th className="py-3 px-4 text-left">Paper</th>
            <th className="py-3 px-4 text-left">Status</th>
            <th className="py-3 px-4 text-left">Score</th>
            <th className="py-3 px-4 text-left">Resources</th>
            <th className="py-3 px-4 text-left">Split View</th>
            <th className="py-3 px-4 text-left">Notes</th>
          </tr>
        </thead>
        <tbody>
          {papers
            .slice()
            .sort((a, b) => b.year - a.year)
            .flatMap((entry) =>
              entry.components.flatMap((comp, i) => {
                const progress = getProgress(comp.id);
                const notesOpen = expandedNotes[comp.id] ?? false;
                const rows = [
                  <tr
                    key={comp.id}
                    className={`border-b border-gray-100 hover:bg-tka-cream/60 transition-colors
                      ${notesOpen ? "border-b-0" : ""}
                      ${progress.status === "completed" ? "opacity-70" : ""}`}
                  >
                    {/* Year — only show once per year group */}
                    <td className="py-3 px-4 font-bold text-tka-navy">
                      {i === 0 ? entry.year : ""}
                    </td>
                    <td className="py-3 px-4 text-gray-700 max-w-xs">{comp.title}</td>
                    <td className="py-3 px-4">
                      <ConfidenceToggle
                        status={progress.status}
                        onChange={(s) => setStatus(comp.id, s)}
                      />
                    </td>
                    <td className="py-3 px-4">
                      <ScoreCell
                        component={comp}
                        score={progress.score}
                        onChange={(v) => setScore(comp.id, v)}
                      />
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        {comp.qpUrl ? (
                          <a
                            href={comp.qpUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-tka-navy border border-tka-navy/30 text-xs px-2 py-1 rounded hover:bg-tka-navy hover:text-white transition-colors"
                          >
                            QP
                          </a>
                        ) : (
                          <span className="text-gray-300 text-xs px-2 py-1 border border-gray-200 rounded cursor-default">
                            QP
                          </span>
                        )}
                        {comp.msUrl ? (
                          <a
                            href={comp.msUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-tka-gold border border-tka-gold/40 text-xs px-2 py-1 rounded hover:bg-tka-gold hover:text-white transition-colors"
                          >
                            MS
                          </a>
                        ) : (
                          <span className="text-gray-300 text-xs px-2 py-1 border border-gray-200 rounded cursor-default">
                            MS
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      {comp.qpUrl ? (
                        <Link
                          href={`/split-screen?qp=${encodeURIComponent(comp.qpUrl)}&ms=${encodeURIComponent(comp.msUrl)}&title=${encodeURIComponent(comp.title)}`}
                          className="text-xs text-tka-navy/50 hover:text-tka-navy flex items-center gap-1 transition-colors"
                        >
                          ⇔ Open
                        </Link>
                      ) : (
                        <span className="text-gray-300 text-xs">—</span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() =>
                          setExpandedNotes((prev) => ({ ...prev, [comp.id]: !prev[comp.id] }))
                        }
                        className={`text-xs px-2 py-1 rounded border transition-colors ${
                          progress.notes
                            ? "border-tka-gold/50 text-tka-gold hover:bg-tka-gold hover:text-white"
                            : "border-gray-200 text-gray-400 hover:border-gray-400 hover:text-gray-600"
                        }`}
                        title={notesOpen ? "Close notes" : "Open notes"}
                      >
                        {notesOpen ? "▲" : progress.notes ? "✎ Note" : "✎"}
                      </button>
                    </td>
                  </tr>,
                ];
                if (notesOpen) {
                  rows.push(
                    <tr key={`${comp.id}-notes`} className="border-b border-gray-100 bg-tka-cream/30">
                      <td colSpan={7} className="px-4 pb-3 pt-1">
                        <textarea
                          autoFocus
                          value={progress.notes ?? ""}
                          onChange={(e) => setNotes(comp.id, e.target.value)}
                          placeholder="Add notes — recurring themes, tricky questions, things to review…"
                          rows={3}
                          className="w-full text-sm border border-gray-200 rounded px-3 py-2
                                     focus:outline-none focus:ring-2 focus:ring-tka-gold/50 resize-none bg-white"
                        />
                      </td>
                    </tr>
                  );
                }
                return rows;
              })
            )}
        </tbody>
      </table>
    </div>
  );
}
