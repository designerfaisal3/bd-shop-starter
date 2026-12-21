import { describe, expect, it } from "vitest";
import { toBanglaDigits, toEnglishDigits, groupLakh, formatTaka, takaInWords, parseBdPhone, districts, divisions, deliveryZone } from "@/lib/bd";

describe("digits", () => {
  it("converts both ways", () => {
    expect(toBanglaDigits("Tk 1250")).toBe("Tk ১২৫০");
    expect(toEnglishDigits("০১৭১২৩৪৫৬৭৮")).toBe("01712345678");
  });
});

describe("money", () => {
  it("groups in lakh/crore", () => {
    expect(groupLakh(999)).toBe("999");
    expect(groupLakh(1000)).toBe("1,000");
    expect(groupLakh(100000)).toBe("1,00,000");
    expect(groupLakh(12345678)).toBe("1,23,45,678");
  });
  it("formats taka", () => {
    expect(formatTaka(12500)).toBe("৳12,500");
    expect(formatTaka(152500, "bn")).toBe("৳\u202F১,৫২,৫০০");
  });
  it("writes taka in words", () => {
    expect(takaInWords(152500, "bn")).toBe("এক লক্ষ বায়ান্ন হাজার পাঁচশত টাকা");
    expect(takaInWords(1, "bn")).toBe("এক টাকা");
    expect(takaInWords(250000000, "bn")).toBe("পঁচিশ কোটি টাকা");
    expect(takaInWords(25000000, "bn")).toBe("দুই কোটি পঞ্চাশ লক্ষ টাকা");
    expect(takaInWords(1890, "en")).toBe("one thousand eight hundred ninety taka");
    expect(takaInWords(0)).toBe("zero taka");
  });
});

describe("phone", () => {
  it.each([
    ["01712345678", "Grameenphone"],
    ["+8801912345678", "Banglalink"],
    ["8801812345678", "Robi"],
    ["01612-345678", "Airtel"],
    ["০১৫১২৩৪৫৬৭৮", "Teletalk"],
    ["1312345678", "Grameenphone"],
  ])("accepts %s", (raw, op) => {
    const r = parseBdPhone(raw);
    expect(r.valid).toBe(true);
    expect(r.operator).toBe(op);
    expect(r.e164).toMatch(/^\+8801[3-9]\d{8}$/);
  });
  it.each(["", "0171234567", "01212345678", "017123456789", "abc"])("rejects %s", (raw) => {
    expect(parseBdPhone(raw).valid).toBe(false);
  });
});

describe("geo", () => {
  it("has 8 divisions and 64 districts, each with areas", () => {
    expect(divisions).toHaveLength(8);
    expect(districts).toHaveLength(64);
    expect(districts.every((d) => d.upazilas.length > 0 && d.bn.length > 0)).toBe(true);
  });
  it("assigns delivery zones", () => {
    expect(deliveryZone("Dhaka", "Gulshan")).toBe("dhaka_city");
    expect(deliveryZone("Dhaka", "Savar")).toBe("dhaka_suburb");
    expect(deliveryZone("Khulna", "Dacope")).toBe("outside_dhaka");
  });
});
