"use client";
import { useState, useEffect } from "react";
import type { PortfolioItem } from "@/lib/types";

const STORAGE_KEY = "gcse_art_portfolio";

interface Props {
  items: PortfolioItem[];
}

export default function PortfolioChecklist({ items }: Props) {
  const [states, setStates] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setStates(JSON.parse(raw));
    } catch { /* ignore */ }
  }, []);

  useEffect(() => {
    if (Object.keys(states).length > 0)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(states));
  }, [states]);

  function toggle(id: string) {
    setStates((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function isComplete(id: string) {
    return states[id] ?? false;
  }

  function daysUntil(deadline: string) {
    const diff = new Date(deadline).getTime() - Date.now();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  }

  function deadlineBadge(deadline: string) {
    const d = daysUntil(deadline);
    if (d < 0) return <span className="text-xs text-red-500 font-semibold">Overdue</span>;
    if (d === 0) return <span className="text-xs text-red-600 font-semibold animate-pulse">Due today!</span>;
    if (d <= 7) return <span className="text-xs text-amber-600 font-semibold">Due in {d}d</span>;
    return (
      <span className="text-xs text-gray-400">
        {new Date(deadline).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
      </span>
    );
  }

  const done = items.filter((i) => isComplete(i.id)).length;

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-tka-navy">Portfolio Checklist</h2>
        <span className="text-sm text-gray-500">
          {done}/{items.length} complete
        </span>
      </div>

      {/* Overall bar */}
      <div className="h-2 bg-gray-100 rounded-full mb-6 overflow-hidden">
        <div
          className="h-full bg-pink-500 rounded-full transition-all duration-500"
          style={{ width: `${(done / items.length) * 100}%` }}
        />
      </div>

      <ol className="space-y-3">
        {items.map((item, idx) => {
          const complete = isComplete(item.id);
          return (
            <li
              key={item.id}
              className={`flex items-start gap-4 p-4 rounded-xl border transition-all
                ${complete
                  ? "border-green-200 bg-green-50"
                  : "border-gray-100 bg-white hover:border-gray-200"
                }`}
            >
              <button
                onClick={() => toggle(item.id)}
                className={`mt-0.5 flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors
                  ${complete
                    ? "bg-green-500 border-green-500 text-white"
                    : "border-gray-300 hover:border-tka-gold"
                  }`}
              >
                {complete && (
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </button>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wide">
                    Step {idx + 1}
                  </span>
                  {deadlineBadge(item.deadline)}
                </div>
                <p className={`font-semibold mt-0.5 ${complete ? "line-through text-gray-400" : "text-tka-navy"}`}>
                  {item.title}
                </p>
                <p className="text-sm text-gray-500 mt-0.5">{item.description}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
