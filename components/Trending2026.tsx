"use client";
import { useState } from "react";
import type { Trending2026Tip } from "@/lib/types";

interface Props {
  tips: Trending2026Tip[];
}

export default function Trending2026({ tips }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className="card overflow-hidden mb-6">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-tka-cream/40 transition-colors"
      >
        <div className="flex items-center gap-3">
          <span className="text-lg">🔥</span>
          <div className="text-left">
            <h2 className="font-bold text-tka-navy">Trending Topics for 2026</h2>
            <p className="text-xs text-gray-500 mt-0.5">
              Based on past paper patterns & examiner reports — not guaranteed
            </p>
          </div>
        </div>
        <span className="text-tka-navy/40 text-sm">{open ? "▲ Hide" : "▼ Show"}</span>
      </button>

      {open && (
        <div className="border-t border-tka-navy/10 px-6 py-4">
          <ul className="space-y-3">
            {tips.map((tip, i) => (
              <li key={i} className="flex gap-3">
                <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-tka-gold/20 text-tka-gold text-xs font-bold flex items-center justify-center">
                  {i + 1}
                </span>
                <div>
                  <p className="font-semibold text-tka-navy text-sm">{tip.topic}</p>
                  <p className="text-gray-500 text-xs mt-0.5">{tip.reason}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-gray-400 italic border-t border-gray-100 pt-3">
            Predictions sourced from examiner reports, teacher forums, and past-paper frequency analysis.
            Revise the full specification — these are likely areas, not a replacement for complete revision.
          </p>
        </div>
      )}
    </div>
  );
}
