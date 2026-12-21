"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { storeConfig } from "../../../store.config";
import { useStore } from "@/components/StoreProvider";
import { takaInWords, toBanglaDigits, findDistrict, findUpazila } from "@/lib/bd";
import { getProduct } from "@/data/products";
import type { Order } from "@/lib/order";

export default function OrderPage() {
  const { locale, t, money } = useStore();
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("bdshop.lastOrder");
      if (raw) setOrder(JSON.parse(raw));
    } catch {
      /* ignore */
    }
  }, []);

  if (!order)
    return (
      <div className="mx-auto mt-20 max-w-md text-center">
        <Link href="/" className="rounded-full bg-emerald-800 px-6 py-3 text-sm font-medium text-white">{t("continueShopping")}</Link>
      </div>
    );

  const d = findDistrict(order.customer.district);
  const u = findUpazila(order.customer.district, order.customer.upazila);
  const place = (x?: { name: string; bn: string }) => (x ? (locale === "bn" ? x.bn : x.name) : "");
  const num = (s: string) => (locale === "bn" ? toBanglaDigits(s) : s);

  return (
    <div className="mx-auto mt-10 max-w-xl">
      <div className="rounded-3xl border border-stone-200 bg-white p-6 text-center sm:p-10">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-100 text-2xl text-emerald-800" aria-hidden>✓</div>
        <h1 className="mt-4 text-2xl font-semibold tracking-tight">{t("thanks")}</h1>
        <p className="mt-2 text-stone-600">{t("weWillCall")}</p>
        <p className="mt-5 inline-block rounded-full bg-stone-100 px-4 py-1.5 font-mono text-sm">
          {t("orderId")}: {order.id}
        </p>
      </div>
      <div className="mt-5 rounded-3xl border border-stone-200 bg-white p-6">
        <ul className="space-y-2 text-sm">
          {order.lines.map((l) => (
            <li key={l.slug} className="flex justify-between gap-3">
              <span>{getProduct(l.slug)?.name[locale] ?? l.name} × {num(String(l.qty))}</span>
              <span>{money(l.total)}</span>
            </li>
          ))}
          <li className="flex justify-between border-t border-stone-200 pt-2 text-stone-600">
            <span>{t("delivery")}</span>
            <span>{order.delivery === 0 ? t("free") : money(order.delivery)}</span>
          </li>
          <li className="flex justify-between text-base font-semibold">
            <span>{t("total")} ({t("cod")})</span>
            <span>{money(order.total)}</span>
          </li>
        </ul>
        <p className="mt-3 text-xs text-stone-500">{t("inWords")}: {takaInWords(order.total, locale)}</p>
        <div className="mt-5 border-t border-stone-200 pt-4 text-sm text-stone-600">
          <p className="font-medium text-stone-900">{order.customer.name} · {num(order.customer.phone)}</p>
          <p>{order.customer.address}, {place(u)}, {place(d)}</p>
        </div>
      </div>
      <p className="mt-6 text-center text-sm text-stone-500">{storeConfig.contact.phone}</p>
      <div className="mt-4 text-center">
        <Link href="/" className="inline-block rounded-full bg-emerald-800 px-6 py-3 text-sm font-medium text-white">{t("continueShopping")}</Link>
      </div>
    </div>
  );
}
