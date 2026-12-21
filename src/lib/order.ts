import { storeConfig } from "../../store.config";
import { products as catalog, type Product } from "@/data/products";
import { parseBdPhone, findDistrict, findUpazila, deliveryZone, type DeliveryZone } from "./bd";

export interface CartLine { slug: string; qty: number }

export interface CheckoutInput {
  name: string;
  phone: string;
  district: string;
  upazila: string;
  address: string;
  note?: string;
  payment: "cod";
  items: CartLine[];
}

export interface OrderLine { slug: string; name: string; price: number; qty: number; total: number }

export interface Order {
  id: string;
  createdAt: string;
  customer: { name: string; phone: string; operator?: string; district: string; upazila: string; address: string; note?: string };
  lines: OrderLine[];
  zone: DeliveryZone;
  subtotal: number;
  delivery: number;
  total: number;
  payment: "cod";
}

export type FieldErrors = Partial<Record<"name" | "phone" | "district" | "upazila" | "address" | "items" | "payment", string>>;

export function deliveryCharge(zone: DeliveryZone, subtotal: number, cfg = storeConfig): number {
  if (cfg.delivery.freeOver !== null && subtotal >= cfg.delivery.freeOver) return 0;
  return cfg.delivery[zone];
}

/** Price lines from the catalog. Never trust prices sent by the browser. */
export function priceLines(items: CartLine[], products: Product[] = catalog): { lines: OrderLine[]; error?: string } {
  const lines: OrderLine[] = [];
  for (const item of items) {
    const p = products.find((x) => x.slug === item.slug);
    const qty = Math.floor(Number(item.qty));
    if (!p) return { lines, error: "unknown_product" };
    if (!p.inStock) return { lines, error: "out_of_stock" };
    if (!(qty >= 1 && qty <= storeConfig.maxQtyPerItem)) return { lines, error: "bad_qty" };
    lines.push({ slug: p.slug, name: p.name.en, price: p.price, qty, total: p.price * qty });
  }
  return { lines };
}

export function validateCheckout(input: Partial<CheckoutInput>): FieldErrors {
  const e: FieldErrors = {};
  if (!input.name || input.name.trim().length < 2) e.name = "name_required";
  if (!parseBdPhone(input.phone ?? "").valid) e.phone = "phone_invalid";
  if (!input.district || !findDistrict(input.district)) e.district = "district_required";
  else if (!input.upazila || !findUpazila(input.district, input.upazila)) e.upazila = "upazila_required";
  if (!input.address || input.address.trim().length < 5) e.address = "address_required";
  if (input.payment !== "cod" || !storeConfig.payments.cod) e.payment = "payment_invalid";
  if (!Array.isArray(input.items) || input.items.length === 0) e.items = "cart_empty";
  return e;
}

function orderId(): string {
  // Date part in Bangladesh time (UTC+6), e.g. 261221
  const ymd = new Date(Date.now() + 6 * 3600_000).toISOString().slice(2, 10).replace(/-/g, "");
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `BD-${ymd}-${rand}`;
}

export function buildOrder(input: CheckoutInput): { order?: Order; errors?: FieldErrors } {
  const errors = validateCheckout(input);
  if (Object.keys(errors).length) return { errors };
  const { lines, error } = priceLines(input.items);
  if (error) return { errors: { items: error } };
  const phone = parseBdPhone(input.phone);
  const subtotal = lines.reduce((s, l) => s + l.total, 0);
  const zone = deliveryZone(input.district, input.upazila);
  const delivery = deliveryCharge(zone, subtotal);
  return {
    order: {
      id: orderId(),
      createdAt: new Date().toISOString(),
      customer: {
        name: input.name.trim(),
        phone: phone.local!,
        operator: phone.operator,
        district: input.district,
        upazila: input.upazila,
        address: input.address.trim(),
        note: input.note?.trim() || undefined,
      },
      lines,
      zone,
      subtotal,
      delivery,
      total: subtotal + delivery,
      payment: "cod",
    },
  };
}
