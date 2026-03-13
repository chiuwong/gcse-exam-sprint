"use client";
import { useSearchParams } from "next/navigation";
import SplitScreen from "./SplitScreen";

export default function SplitScreenLoader() {
  const params = useSearchParams();
  const qpUrl = params.get("qp") ?? "";
  const msUrl = params.get("ms") ?? "";
  const title = params.get("title") ?? "Paper";

  return <SplitScreen qpUrl={qpUrl} msUrl={msUrl} title={title} />;
}
