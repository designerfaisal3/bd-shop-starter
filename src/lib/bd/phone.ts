import { toEnglishDigits } from "./digits";

export type Operator = "Grameenphone" | "Banglalink" | "Robi" | "Airtel" | "Teletalk";

const OPERATORS: Record<string, Operator> = {
  "013": "Grameenphone",
  "017": "Grameenphone",
  "014": "Banglalink",
  "019": "Banglalink",
  "018": "Robi",
  "016": "Airtel",
  "015": "Teletalk",
};

export interface PhoneResult {
  valid: boolean;
  /** Local 11-digit form, e.g. "01712345678" */
  local?: string;
  /** International E.164 form, e.g. "+8801712345678" */
  e164?: string;
  operator?: Operator;
}

/**
 * Validate and normalize a Bangladeshi mobile number.
 * Accepts "01712345678", "+8801712345678", "8801712345678", "০১৭১২-৩৪৫৬৭৮", spaces and dashes.
 */
export function parseBdPhone(raw: string): PhoneResult {
  let s = toEnglishDigits(raw ?? "").replace(/[\s\-().]/g, "");
  if (s.startsWith("+")) s = s.slice(1);
  if (s.startsWith("00880")) s = s.slice(4);
  if (s.startsWith("880")) s = s.slice(2);
  if (/^1[3-9]\d{8}$/.test(s)) s = "0" + s;
  if (!/^01[3-9]\d{8}$/.test(s)) return { valid: false };
  return { valid: true, local: s, e164: "+88" + s, operator: OPERATORS[s.slice(0, 3)] };
}

export const isBdPhone = (raw: string) => parseBdPhone(raw).valid;
