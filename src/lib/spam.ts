/** Shared spam / bot checks for enquiry forms. */

export function digitsOnly(value: string) {
  let digits = value.replace(/\D/g, "");
  if (digits.startsWith("91") && digits.length === 12) digits = digits.slice(2);
  if (digits.startsWith("0") && digits.length === 11) digits = digits.slice(1);
  return digits;
}

const indianMobile = /^[6-9]\d{9}$/;

export function isIndianMobile(value: string) {
  return indianMobile.test(digitsOnly(value));
}

export function isValidEmail(value: string) {
  if (!value.trim()) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

/** Random CamelCase tokens bots paste into name / note / city fields. */
export function looksLikeGibberish(value: string) {
  const text = value.trim();
  if (!text) return false;
  if (/[0-9]{5,}/.test(text)) return true;

  const noSpace = !/\s/.test(text);
  const caseFlips = (text.match(/[a-z][A-Z]|[A-Z]{2,}[a-z]/g) || []).length;
  if (noSpace && text.length >= 10 && caseFlips >= 3) return true;

  if (/^[A-Za-z]+$/.test(text) && text.length >= 8 && !/[aeiouAEIOU]/.test(text)) return true;

  // Long single-token latin names with almost no vowels are usually junk.
  if (noSpace && /^[A-Za-z]{12,}$/.test(text)) {
    const vowels = (text.match(/[aeiouAEIOU]/g) || []).length;
    if (vowels / text.length < 0.2) return true;
  }

  return false;
}

export function isHoneypotFilled(formData: FormData) {
  const website = String(formData.get("website") ?? "").trim();
  const company = String(formData.get("company_url") ?? "").trim();
  return Boolean(website || company);
}

/** Reject submissions completed faster than a human can fill the form. */
export function isSubmittedTooFast(formData: FormData, minMs = 2500) {
  const started = Number(formData.get("formStartedAt") ?? 0);
  if (!Number.isFinite(started) || started <= 0) return false;
  return Date.now() - started < minMs;
}
