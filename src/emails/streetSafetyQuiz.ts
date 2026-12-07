import { enquiryEmailHtml, fieldRow } from "./layout";

export function streetSafetyQuizEmail(payload: Record<string, string>) {
  return {
    subject: `Street Safety Quiz lead — ${payload.name} (${payload.score})`,
    html: enquiryEmailHtml({
      title: "Street Safety Awareness Quiz",
      intro: "A visitor completed the girls & women street safety quiz and shared contact details.",
      rows: [
        fieldRow("Name", payload.name),
        fieldRow("Phone / WhatsApp", payload.phone),
        fieldRow("Email", payload.email || "—"),
        fieldRow("Score", payload.score),
        fieldRow("Answers", payload.answers),
        fieldRow("Submitted", payload.submittedAt),
      ].join(""),
    }),
  };
}
