"use client";

import Image from "next/image";
import Link from "next/link";
import { useStore } from "@/components/StoreProvider";
import { useCartTotals } from "@/components/Summary";
import { toBanglaDigits } from "@/lib/bd";

export default function CartPage() {
  const { locale, t, money, setQty, remove, ready } = useStore();
  const { lines, subtotal } = useCartTotals();
  const n = (v: number) => (locale === "bn" ? toBanglaDigits(v) : String(v));

  if (!ready) return null;
  if (lines.length === 0)
    return (
      <div className="mx-auto mt-20 max-w-md text-center">
        <p className="text-5xl" aria-hidden>🛍️</p>
        <p className="mt-4 text-lg text-stone-600">{t("emptyCart")}</p>
        <Link href="/" className="mt-6 inline-block rounded-full bg-emerald-800 px-6 py-3 text-sm font-medium text-white">
          {t("continueShopping")}
        </Link>
      </div>
    );

  return (
    <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
      <section>
        <h1 className="mb-4 text-2xl font-semibold tracking-tight">{t("cart")}</h1>
        <ul className="divide-y divide-stone-200 rounded-2xl border border-stone-200 bg-white">
          {lines.map((l) => (
            <li key={l.slug} className="flex gap-4 p-4">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-stone-100 sm:h-24 sm:w-24">
                <Image src={l.product.image} alt="" fill sizes="96px" className="object-cover" />
              </div>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-start justify-between gap-3">
                  <Link href={`/product/${l.slug}`} className="font-medium hover:text-emerald-800">{l.product.name[locale]}</Link>
                  <span className="whitespace-nowrap font-semibold">{money(l.product.price * l.qty)}</span>
                </div>
                <span className="text-sm text-stone-500">{money(l.product.price)}</span>
                <div className="mt-auto flex items-center justify-between pt-2">
                  <div className="flex items-center rounded-full border border-stone-300">
                    <button aria-label="−" className="h-8 w-8" onClick={() => setQty(l.slug, l.qty - 1)}>−</button>
                    <span className="w-7 text-center text-sm font-medium">{n(l.qty)}</span>
                    <button aria-label="+" className="h-8 w-8" onClick={() => setQty(l.slug, l.qty + 1)}>+</button>
                  </div>
                  <button onClick={() => remove(l.slug)} className="text-sm text-stone-500 underline-offset-4 hover:text-rose-600 hover:underline">
                    {t("remove")}
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <aside className="h-fit rounded-2xl border border-stone-200 bg-white p-5 lg:sticky lg:top-24">
        <div className="flex justify-between text-stone-600">
          <span>{t("subtotal")}</span>
          <span className="font-semibold text-stone-900">{money(subtotal)}</span>
        </div>
        <p className="mt-2 text-sm text-stone-500">{t("deliveryAtCheckout")}</p>
        <Link href="/checkout" className="mt-5 block rounded-full bg-emerald-800 py-3.5 text-center font-medium text-white transition hover:bg-emerald-900">
          {t("checkout")}
        </Link>
      </aside>
    </div>
  );
}
