/**
 * Everything you need to make the store yours lives here.
 * Change the name, delivery charges and payment options, then edit src/data/products.ts.
 */
export const storeConfig = {
  name: { en: "Nodi Store", bn: "নদী স্টোর" },
  tagline: {
    en: "Everyday goods, delivered anywhere in Bangladesh.",
    bn: "প্রতিদিনের পণ্য, বাংলাদেশের যেকোনো জায়গায় ডেলিভারি।",
  },
  /** Shown in the footer and on the order confirmation page. */
  contact: { phone: "01700-000000", email: "hello@example.com" },
  defaultLocale: "en" as "en" | "bn",

  /** Delivery charges in taka for each courier zone. */
  delivery: {
    dhaka_city: 60,
    dhaka_suburb: 100,
    outside_dhaka: 120,
    /** Orders at or above this subtotal ship free. Set to null to turn off. */
    freeOver: 3000 as number | null,
  },

  payments: {
    cod: true,
    /**
     * Online gateways (bKash, Nagad, SSLCommerz) plug in through src/lib/payments.ts.
     * They are off until you add an adapter and merchant credentials.
     */
    online: false,
  },

  /** Max quantity of one product per order. */
  maxQtyPerItem: 10,
};

export type StoreConfig = typeof storeConfig;
