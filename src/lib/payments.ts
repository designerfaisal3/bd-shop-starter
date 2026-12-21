import type { Order } from "./order";

/**
 * Payment adapter interface. Cash on Delivery works out of the box.
 * To add bKash, Nagad or SSLCommerz, implement this interface with the
 * provider's official merchant API and your own credentials (kept in env vars,
 * never in code), then enable it in store.config.ts.
 */
export interface PaymentAdapter {
  id: string;
  /** Returns a URL to redirect the customer to, or null when no redirect is needed. */
  start(order: Order): Promise<{ redirectUrl: string | null }>;
}

export const cashOnDelivery: PaymentAdapter = {
  id: "cod",
  async start() {
    return { redirectUrl: null };
  },
};
