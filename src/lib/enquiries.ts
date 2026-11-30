import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { sendEnquiryEmail } from "@/lib/mail";
import {
  digitsOnly,
  isHoneypotFilled,
  isIndianMobile,
  isSubmittedTooFast,
  isValidEmail,
  looksLikeGibberish,
} from "@/lib/spam";

export type EnquiryKind = "personal" | "organisation" | "instructor" | "workshop" | "contact" | "centre";

export type EnquiryResult = { ok: true } | { ok: false; error: string };

const filePath = path.join(process.cwd(), "data", "enquiries.json");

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

function required(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

/** Pretend success so bots do not retry. Never emails the team. */
function dropSpam(reason: string): EnquiryResult {
  console.warn(`[enquiry spam dropped] ${reason}`);
  return { ok: true };
}

export async function submitEnquiry(
  kind: EnquiryKind,
  formData: FormData,
): Promise<EnquiryResult> {
  if (isHoneypotFilled(formData) || isSubmittedTooFast(formData)) {
    return dropSpam("honeypot or too-fast submit");
  }

  const name = required(formData, "name");
  const phone = required(formData, "phone");
  const email = required(formData, "email");
  const city = required(formData, "city");
  const experienceNote = required(formData, "experienceNote");
  const message = required(formData, "message");

  if (name.length < 2) {
    return { ok: false, error: "Please enter your full name." };
  }
  if (looksLikeGibberish(name) || looksLikeGibberish(city) || looksLikeGibberish(experienceNote) || looksLikeGibberish(message)) {
    return dropSpam(`gibberish fields kind=${kind}`);
  }
  if (!isIndianMobile(phone)) {
    return { ok: false, error: "Please enter a valid 10-digit Indian mobile / WhatsApp number." };
  }
  if (!isValidEmail(email)) {
    return { ok: false, error: "Please enter a valid email address." };
  }

  const payload: Record<string, string> = {
    kind,
    name,
    phone: digitsOnly(phone),
    email,
    city,
    submittedAt: new Date().toISOString(),
  };

  for (const [key, value] of formData.entries()) {
    if (typeof value !== "string" || key in payload) continue;
    if (key === "website" || key === "company_url" || key === "formStartedAt") continue;
    payload[key] = value;
  }

  try {
    await persist(payload);
  } catch {
    // Local JSON backup is optional; email is the delivery path.
  }

  const sent = await sendEnquiryEmail(payload);
  if (!sent.ok) {
    return { ok: false, error: "Could not send your enquiry. Please call or WhatsApp us." };
  }
  return { ok: true };
}
