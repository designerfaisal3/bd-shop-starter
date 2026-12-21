import { describe, expect, it } from "vitest";
import { buildOrder, deliveryCharge, validateCheckout } from "@/lib/order";

const base = {
  name: "Rahim Uddin",
  phone: "01712345678",
  district: "Khulna",
  upazila: "Dacope",
  address: "House 12, Bazar Road",
  payment: "cod" as const,
  items: [{ slug: "clay-water-jug", qty: 2 }],
};

describe("order", () => {
  it("builds a priced order from the catalog", () => {
    const { order } = buildOrder(base);
    expect(order).toBeDefined();
    expect(order!.subtotal).toBe(700);
    expect(order!.zone).toBe("outside_dhaka");
    expect(order!.delivery).toBe(120);
    expect(order!.total).toBe(820);
    expect(order!.id).toMatch(/^BD-\d{6}-[A-Z0-9]{4}$/);
  });
  it("ignores prices sent by the browser", () => {
    const { order } = buildOrder({ ...base, items: [{ slug: "clay-water-jug", qty: 1, price: 1 } as never] });
    expect(order!.subtotal).toBe(350);
  });
  it("gives free delivery over the threshold", () => {
    expect(deliveryCharge("outside_dhaka", 3000)).toBe(0);
    expect(deliveryCharge("dhaka_city", 2999)).toBe(60);
  });
  it("reports field errors", () => {
    const e = validateCheckout({ ...base, phone: "123", upazila: "Gulshan", name: "" });
    expect(e).toMatchObject({ phone: "phone_invalid", upazila: "upazila_required", name: "name_required" });
  });
  it("rejects out of stock and bad quantities", () => {
    expect(buildOrder({ ...base, items: [{ slug: "steel-tiffin-box", qty: 1 }] }).errors?.items).toBe("out_of_stock");
    expect(buildOrder({ ...base, items: [{ slug: "clay-water-jug", qty: 99 }] }).errors?.items).toBe("bad_qty");
    expect(buildOrder({ ...base, items: [{ slug: "nope", qty: 1 }] }).errors?.items).toBe("unknown_product");
  });
});
