"use client";
import { useState } from "react";
import Link from "next/link";

interface Props {
  qpUrl: string;
  msUrl: string;
  title: string;
}

type RightPanel = "notes" | "ms";

export default function SplitScreen({ qpUrl, msUrl, title }: Props) {
  const [rightPanel, setRightPanel] = useState<RightPanel>("notes");
  const [notes, setNotes] = useState("");
  const [saved, setSaved] = useState(false);

  function saveNotes() {
    localStorage.setItem(`notes_${encodeURIComponent(title)}`, notes);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  // Load saved notes on first render
  useState(() => {
    const stored = localStorage.getItem(`notes_${encodeURIComponent(title)}`);
    if (stored) setNotes(stored);
  });

  return (
    <div className="h-screen flex flex-col bg-tka-navy">
      {/* Top bar */}
      <div className="flex items-center gap-4 px-4 py-2 border-b border-white/10 flex-shrink-0">
        <Link href="/" className="text-tka-gold text-sm font-bold hover:text-tka-gold-light transition-colors">
          ← Dashboard
        </Link>
        <div className="flex-1 min-w-0">
          <p className="text-white/80 text-sm truncate">{title}</p>
        </div>
        <div className="flex gap-1 flex-shrink-0">
          <button
            onClick={() => setRightPanel("notes")}
            className={`text-xs px-3 py-1.5 rounded-lg transition-colors font-medium
              ${rightPanel === "notes"
                ? "bg-tka-gold text-tka-navy"
                : "text-white/60 hover:text-white"
              }`}
          >
            📝 Notes
          </button>
          {msUrl && (
            <button
              onClick={() => setRightPanel("ms")}
              className={`text-xs px-3 py-1.5 rounded-lg transition-colors font-medium
                ${rightPanel === "ms"
                  ? "bg-tka-gold text-tka-navy"
                  : "text-white/60 hover:text-white"
                }`}
            >
              ✓ Mark Scheme
            </button>
          )}
        </div>
      </div>

      {/* Split panels */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left — Question Paper PDF */}
        <div className="flex-1 border-r border-white/10">
          {qpUrl ? (
            <iframe
              src={qpUrl}
              className="w-full h-full"
              title="Question Paper"
            />
          ) : (
            <div className="flex items-center justify-center h-full text-white/40 text-sm">
              No Question Paper URL set. Edit data/papers.json to add it.
            </div>
          )}
        </div>

        {/* Right — Notes or Mark Scheme */}
        <div className="w-[42%] flex flex-col bg-white">
          {rightPanel === "notes" ? (
            <>
              <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
                <span className="font-semibold text-tka-navy text-sm">Digital Notepad</span>
                <button
                  onClick={saveNotes}
                  className={`text-xs px-3 py-1 rounded-full transition-colors font-medium
                    ${saved
                      ? "bg-green-100 text-green-700"
                      : "bg-tka-gold/20 text-tka-navy hover:bg-tka-gold/30"
                    }`}
                >
                  {saved ? "Saved ✓" : "Save"}
                </button>
              </div>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Write your answers, working, or annotations here…"
                className="flex-1 p-4 text-sm text-gray-700 resize-none focus:outline-none font-mono leading-relaxed"
              />
            </>
          ) : (
            <>
              <div className="flex items-center px-4 py-3 border-b border-gray-100">
                <span className="font-semibold text-tka-navy text-sm">Mark Scheme</span>
              </div>
              {msUrl ? (
                <iframe
                  src={msUrl}
                  className="flex-1 w-full"
                  title="Mark Scheme"
                />
              ) : (
                <div className="flex-1 flex items-center justify-center text-gray-400 text-sm">
                  No Mark Scheme URL set.
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
