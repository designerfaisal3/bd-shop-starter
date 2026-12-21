import type { Order } from "./order";

/**
 * Sends each new order to ORDER_WEBHOOK_URL (a Google Apps Script, Zapier, Make,
 * n8n, GoHighLevel inbound webhook, or your own API). If it is not set, the order is logged.
 */
export async function notifyOrder(order: Order): Promise<void> {
  const url = process.env.ORDER_WEBHOOK_URL;
  if (!url) {
    console.log("[order]", JSON.stringify(order));
    return;
  }
  const headers: Record<string, string> = { "content-type": "application/json" };
  if (process.env.ORDER_WEBHOOK_SECRET) headers["x-webhook-secret"] = process.env.ORDER_WEBHOOK_SECRET;
  const res = await fetch(url, { method: "POST", headers, body: JSON.stringify(order) });
  if (!res.ok) throw new Error(`Order webhook returned ${res.status}`);
}
