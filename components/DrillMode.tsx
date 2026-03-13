"use client";
import { useState, useEffect, useCallback } from "react";
import type { DrillQuestion } from "@/lib/types";

interface Props {
  /** Pass all drill questions from the science subjects */
  questions: DrillQuestion[];
}

const DRILL_SECONDS = 600; // 10 minutes

export default function DrillMode({ questions }: Props) {
  const [open, setOpen] = useState(false);
  const [queue, setQueue] = useState<DrillQuestion[]>([]);
  const [idx, setIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [timeLeft, setTimeLeft] = useState(DRILL_SECONDS);
  const [running, setRunning] = useState(false);

  // Shuffle helper
  function shuffle<T>(arr: T[]): T[] {
    return [...arr].sort(() => Math.random() - 0.5);
  }

  function start() {
    setQueue(shuffle(questions));
    setIdx(0);
    setRevealed(false);
    setTimeLeft(DRILL_SECONDS);
    setRunning(true);
    setOpen(true);
  }

  // Countdown timer
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) { setRunning(false); return 0; }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  const next = useCallback(() => {
    setRevealed(false);
    setIdx((i) => Math.min(i + 1, queue.length - 1));
  }, [queue.length]);

  function fmt(s: number) {
    const m = Math.floor(s / 60).toString().padStart(2, "0");
    const sec = (s % 60).toString().padStart(2, "0");
    return `${m}:${sec}`;
  }

  if (!open) {
    return (
      <button
        onClick={start}
        disabled={questions.length === 0}
        className="btn-primary flex items-center gap-2 disabled:opacity-40"
      >
        ⚡ 10-Minute Drill ({questions.length} questions)
      </button>
    );
  }

  const q = queue[idx];

  return (
    <div className="fixed inset-0 bg-tka-navy/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="card w-full max-w-2xl p-6 flex flex-col gap-5">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">⚡</span>
            <div>
              <div className="font-bold text-tka-navy">10-Minute Drill</div>
              <div className="text-xs text-gray-400">
                Question {idx + 1} of {queue.length}
              </div>
            </div>
          </div>
          {/* Timer */}
          <div
            className={`tabular-nums font-mono text-2xl font-bold
              ${timeLeft <= 60 ? "text-red-500 animate-pulse-slow" : "text-tka-navy"}`}
          >
            {fmt(timeLeft)}
          </div>
        </div>

        {/* Time up */}
        {!running && timeLeft === 0 && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-center">
            <p className="text-red-700 font-bold text-lg">Time&apos;s up!</p>
            <p className="text-sm text-red-500">You answered {idx} question{idx !== 1 ? "s" : ""}.</p>
          </div>
        )}

        {/* Question */}
        {q && (
          <>
            <div className="bg-tka-cream rounded-xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-bold bg-tka-navy text-white px-2 py-0.5 rounded-full">
                  {q.topic}
                </span>
                <span className="text-xs text-gray-400">{q.marks} mark{q.marks !== 1 ? "s" : ""}</span>
              </div>
              <p className="text-tka-navy font-medium leading-relaxed">{q.question}</p>
            </div>

            {/* Mark scheme (hidden until revealed) */}
            {revealed ? (
              <div className="bg-green-50 border border-green-200 rounded-xl p-5">
                <div className="text-xs font-bold text-green-700 uppercase tracking-wide mb-2">
                  Mark Scheme
                </div>
                <p className="text-green-800 text-sm leading-relaxed whitespace-pre-line">
                  {q.markScheme}
                </p>
              </div>
            ) : (
              <button
                onClick={() => setRevealed(true)}
                className="border-2 border-dashed border-gray-200 rounded-xl py-4 text-gray-400
                           hover:border-tka-gold hover:text-tka-gold transition-colors text-sm font-medium"
              >
                Tap to reveal mark scheme
              </button>
            )}

            {/* Controls */}
            <div className="flex gap-3 justify-end">
              <button onClick={() => { setOpen(false); setRunning(false); }} className="btn-ghost text-sm">
                Exit
              </button>
              {idx < queue.length - 1 ? (
                <button onClick={next} className="btn-primary text-sm">
                  Next Question →
                </button>
              ) : (
                <button onClick={() => { setOpen(false); setRunning(false); }} className="btn-primary text-sm">
                  Finish Drill ✓
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
