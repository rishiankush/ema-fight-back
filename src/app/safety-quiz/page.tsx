import type { Metadata } from "next";
import { pageMetadata } from "@/content/seo";
import { SafetyQuizView } from "./SafetyQuizView";

export const metadata: Metadata = pageMetadata("safetyQuiz");

export default function SafetyQuizPage() {
  return <SafetyQuizView />;
}
