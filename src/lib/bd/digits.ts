const BN = "০১২৩৪৫৬৭৮৯";

/** Convert ASCII digits in a string to Bangla digits: "123" → "১২৩". */
export function toBanglaDigits(input: string | number): string {
  return String(input).replace(/[0-9]/g, (d) => BN[Number(d)]);
}

/** Convert Bangla digits in a string to ASCII digits: "০১৭" → "017". */
export function toEnglishDigits(input: string): string {
  return input.replace(/[০-৯]/g, (d) => String(BN.indexOf(d)));
}
