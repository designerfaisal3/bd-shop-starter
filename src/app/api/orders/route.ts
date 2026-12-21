import { NextResponse } from "next/server";
import { buildOrder, type CheckoutInput } from "@/lib/order";
import { notifyOrder } from "@/lib/notify";

export async function POST(req: Request) {
  let body: CheckoutInput;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad_json" }, { status: 400 });
  }

  const { order, errors } = buildOrder(body);
  if (!order) return NextResponse.json({ errors }, { status: 422 });

  try {
    await notifyOrder(order);
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "server_error" }, { status: 502 });
  }
  return NextResponse.json({ order }, { status: 201 });
}
