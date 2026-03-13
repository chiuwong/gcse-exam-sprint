"use client";
import { useState, useEffect } from "react";

// May 11, 2026 — TKA GCSE first exam day
const EXAM_DATE = new Date("2026-05-11T09:00:00");

export function useCountdown() {
  const [days, setDays] = useState<number | null>(null);

  useEffect(() => {
    function calc() {
      const now = new Date();
      const diff = EXAM_DATE.getTime() - now.getTime();
      setDays(Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24))));
    }
    calc();
    const id = setInterval(calc, 60_000); // refresh every minute
    return () => clearInterval(id);
  }, []);

  return { days, examDate: EXAM_DATE };
}
