import ExamCountdown from "@/components/ExamCountdown";
import SubjectGridClient from "@/components/SubjectGridClient";
import papersData from "@/data/papers.json";
import type { SubjectsData } from "@/lib/types";

const data = papersData as SubjectsData;

export default function DashboardPage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Top countdown banner */}
      <ExamCountdown />

      {/* Page content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-tka-navy">
            GCSE Exam Sprint
          </h1>
          <p className="text-gray-500 mt-1">
            The Kingston Academy · Track your past paper practice
          </p>
        </div>

        {/* Subject grid (needs client for localStorage) */}
        <SubjectGridClient subjects={data.subjects} />
      </main>

      <footer className="text-center text-xs text-gray-400 py-4 border-t border-gray-100">
        The Kingston Academy · AQA GCSEs 2026 · All progress saved locally in your browser
      </footer>
    </div>
  );
}
