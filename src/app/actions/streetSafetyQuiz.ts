"use server";

import type { QuizOption } from "@/content/streetSafetyQuiz";
import { submitStreetSafetyQuiz, type StreetSafetyQuizResult } from "@/lib/streetSafetyQuiz";

export async function completeStreetSafetyQuiz(input: {
  name: string;
  phone: string;
  email?: string;
  answers: Record<number, QuizOption["id"]>;
}): Promise<StreetSafetyQuizResult> {
  return submitStreetSafetyQuiz(input);
}
