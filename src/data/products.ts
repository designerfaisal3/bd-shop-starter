export interface Product {
  slug: string;
  name: { en: string; bn: string };
  description: { en: string; bn: string };
  /** Price in whole taka */
  price: number;
  /** Optional original price to show a discount */
  comparePrice?: number;
  image: string;
  category: "home" | "kitchen" | "fashion" | "gadgets";
  inStock: boolean;
}

/**
 * Sample catalog. Replace with your own products,
 * or load them from a CMS / database in src/lib/catalog.ts.
 */
export const products: Product[] = [
  {
    slug: "nakshi-cushion-cover",
    name: { en: "Nakshi Cushion Cover", bn: "নকশি কুশন কভার" },
    description: {
      en: "Hand-stitched cotton cover with a traditional nakshi kantha pattern. 16 × 16 inch.",
      bn: "ঐতিহ্যবাহী নকশি কাঁথার নকশায় হাতে সেলাই করা সুতি কভার। ১৬ × ১৬ ইঞ্চি।",
    },
    price: 450,
    comparePrice: 600,
    image: "/products/cushion.svg",
    category: "home",
    inStock: true,
  },
  {
    slug: "clay-water-jug",
    name: { en: "Clay Water Jug", bn: "মাটির জগ" },
    description: {
      en: "Keeps water naturally cool. Made by potters in Khulna. 1.5 litre.",
      bn: "পানি প্রাকৃতিকভাবে ঠান্ডা রাখে। খুলনার কুমারদের তৈরি। ১.৫ লিটার।",
    },
    price: 350,
    image: "/products/jug.svg",
    category: "kitchen",
    inStock: true,
  },
  {
    slug: "jamdani-scarf",
    name: { en: "Jamdani Scarf", bn: "জামদানি স্কার্ফ" },
    description: {
      en: "Lightweight handloom jamdani scarf. Soft, breathable, made in Narayanganj.",
      bn: "হালকা তাঁতের জামদানি স্কার্ফ। নরম, আরামদায়ক, নারায়ণগঞ্জে তৈরি।",
    },
    price: 1250,
    comparePrice: 1500,
    image: "/products/scarf.svg",
    category: "fashion",
    inStock: true,
  },
  {
    slug: "bamboo-lamp",
    name: { en: "Bamboo Table Lamp", bn: "বাঁশের টেবিল ল্যাম্প" },
    description: {
      en: "Warm light through a woven bamboo shade. LED bulb included.",
      bn: "বোনা বাঁশের শেডে উষ্ণ আলো। এলইডি বাল্ব সহ।",
    },
    price: 1890,
    image: "/products/lamp.svg",
    category: "home",
    inStock: true,
  },
  {
    slug: "power-bank-10000",
    name: { en: "Power Bank 10,000 mAh", bn: "পাওয়ার ব্যাংক ১০,০০০ mAh" },
    description: {
      en: "Slim fast-charging power bank with USB-C in and out. Survives load-shedding.",
      bn: "স্লিম ফাস্ট-চার্জিং পাওয়ার ব্যাংক, USB-C ইন ও আউট। লোডশেডিংয়ের সঙ্গী।",
    },
    price: 1650,
    comparePrice: 1990,
    image: "/products/powerbank.svg",
    category: "gadgets",
    inStock: true,
  },
  {
    slug: "steel-tiffin-box",
    name: { en: "Steel Tiffin Box", bn: "স্টিলের টিফিন বক্স" },
    description: {
      en: "Three-tier stainless steel tiffin carrier with a leak-proof lid.",
      bn: "তিন তাকের স্টেইনলেস স্টিল টিফিন ক্যারিয়ার, লিক-প্রুফ ঢাকনা।",
    },
    price: 780,
    image: "/products/tiffin.svg",
    category: "kitchen",
    inStock: false,
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
