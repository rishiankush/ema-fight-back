import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { streetSafetyQuizEmail } from "@/emails/streetSafetyQuiz";
import { scoreStreetSafetyQuiz, streetSafetyQuiz, type QuizOption } from "@/content/streetSafetyQuiz";
import { sendHtmlEmail, teamRecipients } from "@/lib/mail";
import { digitsOnly, isIndianMobile, isValidEmail, looksLikeGibberish } from "@/lib/spam";

export type StreetSafetyQuizResult =
  | { ok: true; correct: number; total: number }
  | { ok: false; error: string };

const filePath = path.join(process.cwd(), "data", "safety-quiz-leads.json");

async function persist(entry: Record<string, string>) {
  await mkdir(path.dirname(filePath), { recursive: true });
  let existing: Record<string, string>[] = [];
  try {
    existing = JSON.parse(await readFile(filePath, "utf8")) as Record<string, string>[];
  } catch {
    existing = [];
  }
  existing.push(entry);
  await writeFile(filePath, JSON.stringify(existing, null, 2));
}

export async function submitStreetSafetyQuiz(input: {
  name: string;
  phone: string;
  email?: string;
  answers: Record<number, QuizOption["id"]>;
}): Promise<StreetSafetyQuizResult> {
  const name = input.name.trim();
  const phone = input.phone.trim();
  const email = (input.email ?? "").trim();

  if (name.length < 2) {
    return { ok: false, error: "Please enter your full name." };
  }
  if (looksLikeGibberish(name)) {
    return { ok: false, error: "Please enter a valid name." };
  }
  if (!isIndianMobile(phone)) {
    return { ok: false, error: "Please enter a valid 10-digit Indian mobile / WhatsApp number." };
  }
  if (email && !isValidEmail(email)) {
    return { ok: false, error: "Please enter a valid email address." };
  }

  for (const question of streetSafetyQuiz.questions) {
    if (!input.answers[question.id]) {
      return { ok: false, error: "Please answer every question before submitting." };
    }
  }

  const { correct, total } = scoreStreetSafetyQuiz(input.answers);
  const answerLines = streetSafetyQuiz.questions
    .map((question) => {
      const chosen = input.answers[question.id];
      const chosenLabel = question.options.find((option) => option.id === chosen)?.label ?? chosen;
      const ok = chosen === question.answer ? "✓" : "✗";
      return `Q${question.id} ${ok} chose ${chosen.toUpperCase()}) ${chosenLabel}`;
    })
    .join("\n");

  const payload = {
    kind: "street-safety-quiz",
    name,
    phone: digitsOnly(phone),
    email,
    score: `${correct}/${total}`,
    answers: answerLines,
    submittedAt: new Date().toISOString(),
  };

  try {
    await persist(payload);
  } catch {
    // Local JSON backup is optional; email is the delivery path.
  }

  const template = streetSafetyQuizEmail(payload);
  const sent = await sendHtmlEmail({
    to: teamRecipients(),
    subject: template.subject,
    html: template.html,
    replyTo: email || undefined,
  });

  if (!sent.ok) {
    return { ok: false, error: "Could not save your quiz result. Please call or WhatsApp us." };
  }

  return { ok: true, correct, total };
}
