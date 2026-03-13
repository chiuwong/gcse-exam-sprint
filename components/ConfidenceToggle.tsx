"use client";
import type { PaperStatus } from "@/lib/types";

const STATES: { value: PaperStatus; label: string; classes: string }[] = [
  {
    value: "not_started",
    label: "Not Started",
    classes: "bg-gray-100 text-gray-500 hover:bg-gray-200",
  },
  {
    value: "in_progress",
    label: "In Progress",
    classes: "bg-amber-100 text-amber-700 hover:bg-amber-200",
  },
  {
    value: "completed",
    label: "Completed",
    classes: "bg-green-100 text-green-700 hover:bg-green-200",
  },
];

interface Props {
  status: PaperStatus;
  onChange: (next: PaperStatus) => void;
}

export default function ConfidenceToggle({ status, onChange }: Props) {
  const current = STATES.find((s) => s.value === status) ?? STATES[0];

  function cycle() {
    const idx = STATES.indexOf(current);
    onChange(STATES[(idx + 1) % STATES.length].value);
  }

  return (
    <button
      onClick={cycle}
      className={`
        ${current.classes}
        text-xs font-semibold px-3 py-1.5 rounded-full
        transition-colors duration-150 whitespace-nowrap
      `}
    >
      {current.label}
    </button>
  );
}
