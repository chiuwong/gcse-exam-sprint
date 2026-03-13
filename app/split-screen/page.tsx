import { Suspense } from "react";
import SplitScreenLoader from "@/components/SplitScreenLoader";

export default function SplitScreenPage() {
  return (
    <Suspense
      fallback={
        <div className="h-screen flex items-center justify-center bg-tka-navy text-white/50">
          Loading…
        </div>
      }
    >
      <SplitScreenLoader />
    </Suspense>
  );
}
