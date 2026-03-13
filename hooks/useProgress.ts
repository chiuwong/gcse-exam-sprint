"use client";
import { useState, useEffect, useCallback } from "react";
import type { PaperProgress, PaperStatus, ProgressMap } from "@/lib/types";

const STORAGE_KEY = "gcse_progress";

const defaultProgress = (): PaperProgress => ({
  status: "not_started",
  score: null,
  notes: "",
});

export function useProgress() {
  const [progressMap, setProgressMap] = useState<ProgressMap>({});

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setProgressMap(JSON.parse(raw));
    } catch {
      // ignore corrupt storage
    }
  }, []);

  // Persist whenever progressMap changes
  useEffect(() => {
    if (Object.keys(progressMap).length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progressMap));
    }
  }, [progressMap]);

  const getProgress = useCallback(
    (paperId: string): PaperProgress =>
      progressMap[paperId] ?? defaultProgress(),
    [progressMap]
  );

  const setStatus = useCallback((paperId: string, status: PaperStatus) => {
    setProgressMap((prev) => ({
      ...prev,
      [paperId]: { ...(prev[paperId] ?? defaultProgress()), status },
    }));
  }, []);

  const setScore = useCallback((paperId: string, score: number | null) => {
    setProgressMap((prev) => ({
      ...prev,
      [paperId]: { ...(prev[paperId] ?? defaultProgress()), score },
    }));
  }, []);

  const setNotes = useCallback((paperId: string, notes: string) => {
    setProgressMap((prev) => ({
      ...prev,
      [paperId]: { ...(prev[paperId] ?? defaultProgress()), notes },
    }));
  }, []);

  return { getProgress, setStatus, setScore, setNotes, progressMap };
}
