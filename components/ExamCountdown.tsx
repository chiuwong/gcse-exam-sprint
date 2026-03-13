"use client";
import { useCountdown } from "@/hooks/useCountdown";

export default function ExamCountdown() {
  const { days, examDate } = useCountdown();

  const urgencyColor =
    days === null ? "bg-tka-navy" :
    days <= 14    ? "bg-red-700" :
    days <= 30    ? "bg-amber-600" :
                    "bg-tka-navy";

  return (
    <div className={`${urgencyColor} text-white px-6 py-4 flex items-center justify-between gap-4`}>
      {/* Left: branding */}
      <div className="flex items-center gap-3">
        <span className="text-tka-gold font-bold text-lg tracking-wide">TKA</span>
        <span className="text-white/60 text-sm hidden sm:block">GCSE Exam Sprint</span>
      </div>

      {/* Centre: countdown */}
      <div className="flex items-center gap-3 text-center">
        <div>
          {days === null ? (
            <span className="text-white/60 text-sm">Loading…</span>
          ) : days === 0 ? (
            <span className="font-bold text-tka-gold text-lg">Exams are TODAY!</span>
          ) : (
            <>
              <span className="font-bold text-tka-gold text-3xl tabular-nums">{days}</span>
              <span className="text-white/80 text-sm ml-2">
                day{days !== 1 ? "s" : ""} until first GCSE
              </span>
            </>
          )}
        </div>
        <div className="hidden md:block text-white/50 text-xs border-l border-white/20 pl-3">
          {examDate.toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </div>
      </div>

      {/* Right: progress ring placeholder */}
      <div className="text-xs text-white/50 text-right hidden sm:block">
        <div>AQA · 2025–26</div>
        <div>The Kingston Academy</div>
      </div>
    </div>
  );
}
