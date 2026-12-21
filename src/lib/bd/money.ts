import { toBanglaDigits } from "./digits";

/**
 * Group an integer the South Asian way: 1234567 → "12,34,567".
 */
export function groupLakh(n: number): string {
  const neg = n < 0;
  const s = String(Math.round(Math.abs(n)));
  if (s.length <= 3) return (neg ? "-" : "") + s;
  const last3 = s.slice(-3);
  const rest = s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",");
  return (neg ? "-" : "") + rest + "," + last3;
}

/**
 * Format taka: formatTaka(12500) → "৳12,500", formatTaka(12500, "bn") → "৳ ১২,৫০০".
 * Bangla adds a narrow no-break space so "৳" is not read as part of the number.
 */
export function formatTaka(amount: number, locale: "en" | "bn" = "en"): string {
  const grouped = groupLakh(amount);
  return locale === "bn" ? "৳\u202F" + toBanglaDigits(grouped) : "৳" + grouped;
}

const ONES_BN = [
  "", "এক", "দুই", "তিন", "চার", "পাঁচ", "ছয়", "সাত", "আট", "নয়", "দশ",
  "এগারো", "বারো", "তেরো", "চৌদ্দ", "পনেরো", "ষোলো", "সতেরো", "আঠারো", "উনিশ", "বিশ",
  "একুশ", "বাইশ", "তেইশ", "চব্বিশ", "পঁচিশ", "ছাব্বিশ", "সাতাশ", "আটাশ", "ঊনত্রিশ", "ত্রিশ",
  "একত্রিশ", "বত্রিশ", "তেত্রিশ", "চৌত্রিশ", "পঁয়ত্রিশ", "ছত্রিশ", "সাঁইত্রিশ", "আটত্রিশ", "ঊনচল্লিশ", "চল্লিশ",
  "একচল্লিশ", "বিয়াল্লিশ", "তেতাল্লিশ", "চুয়াল্লিশ", "পঁয়তাল্লিশ", "ছেচল্লিশ", "সাতচল্লিশ", "আটচল্লিশ", "ঊনপঞ্চাশ", "পঞ্চাশ",
  "একান্ন", "বায়ান্ন", "তিপ্পান্ন", "চুয়ান্ন", "পঞ্চান্ন", "ছাপ্পান্ন", "সাতান্ন", "আটান্ন", "ঊনষাট", "ষাট",
  "একষট্টি", "বাষট্টি", "তেষট্টি", "চৌষট্টি", "পঁয়ষট্টি", "ছেষট্টি", "সাতষট্টি", "আটষট্টি", "ঊনসত্তর", "সত্তর",
  "একাত্তর", "বাহাত্তর", "তিয়াত্তর", "চুয়াত্তর", "পঁচাত্তর", "ছিয়াত্তর", "সাতাত্তর", "আটাত্তর", "ঊনআশি", "আশি",
  "একাশি", "বিরাশি", "তিরাশি", "চুরাশি", "পঁচাশি", "ছিয়াশি", "সাতাশি", "আটাশি", "ঊননব্বই", "নব্বই",
  "একানব্বই", "বিরানব্বই", "তিরানব্বই", "চুরানব্বই", "পঁচানব্বই", "ছিয়ানব্বই", "সাতানব্বই", "আটানব্বই", "নিরানব্বই",
];
const ONES_EN = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten",
  "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const TENS_EN = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];

function below100En(n: number): string {
  if (n < 20) return ONES_EN[n];
  return TENS_EN[Math.floor(n / 10)] + (n % 10 ? "-" + ONES_EN[n % 10] : "");
}

/**
 * Whole taka in words using crore/lakh/thousand/hundred.
 * takaInWords(152500, "bn") → "এক লক্ষ বায়ান্ন হাজার পাঁচশত টাকা"
 */
export function takaInWords(amount: number, locale: "en" | "bn" = "en"): string {
  let n = Math.floor(Math.abs(amount));
  if (n === 0) return locale === "bn" ? "শূন্য টাকা" : "zero taka";
  const parts: string[] = [];
  const units: [number, string, string][] = [
    [10_000_000, "কোটি", "crore"],
    [100_000, "লক্ষ", "lakh"],
    [1_000, "হাজার", "thousand"],
    [100, "শত", "hundred"],
  ];
  const crore = Math.floor(n / 10_000_000);
  if (crore > 0) {
    parts.push(takaInWords(crore, locale).replace(/ (টাকা|taka)$/, ""), locale === "bn" ? "কোটি" : "crore");
    n %= 10_000_000;
  }
  for (const [value, bn, en] of units.slice(1)) {
    const q = Math.floor(n / value);
    if (q > 0) {
      if (locale === "bn") parts.push(value === 100 ? ONES_BN[q] + bn : ONES_BN[q] + " " + bn);
      else parts.push(below100En(q) + " " + en);
      n %= value;
    }
  }
  if (n > 0) parts.push(locale === "bn" ? ONES_BN[n] : below100En(n));
  return parts.join(" ") + (locale === "bn" ? " টাকা" : " taka");
}
