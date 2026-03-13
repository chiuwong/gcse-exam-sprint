// ─── Paper progress (stored in localStorage) ──────────────────────────────
export type PaperStatus = "not_started" | "in_progress" | "completed";

export interface PaperProgress {
  status: PaperStatus;
  score: number | null; // raw marks achieved
  notes: string;
}

// ─── Data model (from data/papers.json) ───────────────────────────────────
export interface PaperComponent {
  id: string;           // unique, e.g. "geo-2024-p1"
  title: string;        // "Paper 1: Living with the Physical Environment"
  paperNumber: number;
  maxScore: number;
  qpUrl: string;        // Question Paper PDF URL (fill in manually)
  msUrl: string;        // Mark Scheme PDF URL (fill in manually)
  drillQuestions?: DrillQuestion[]; // optional for 10-min drill
}

export interface YearEntry {
  year: number;
  components: PaperComponent[];
}

export interface Trending2026Tip {
  topic: string;
  reason: string;
}

export interface Subject {
  id: string;
  name: string;
  examBoard: string;
  icon: string;
  colorClass: string;   // Tailwind bg color class, e.g. "bg-emerald-600"
  type: "paper" | "art";
  papers?: YearEntry[];                   // for type "paper"
  portfolioItems?: PortfolioItem[];       // for type "art"
  trending2026?: Trending2026Tip[];
}

export interface SubjectsData {
  subjects: Subject[];
}

// ─── Art / Portfolio ───────────────────────────────────────────────────────
export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  deadline: string;     // ISO date string "YYYY-MM-DD"
  completed: boolean;
}

// ─── 10-Minute Drill ──────────────────────────────────────────────────────
export interface DrillQuestion {
  id: string;
  topic: string;
  question: string;
  markScheme: string;
  marks: number;
}

// ─── Convenience type for progress map ────────────────────────────────────
export type ProgressMap = Record<string, PaperProgress>;
