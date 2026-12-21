"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Product } from "@/data/products";
import { useStore } from "@/components/StoreProvider";
import { storeConfig } from "../../../../store.config";
import { toBanglaDigits } from "@/lib/bd";

export function ProductDetail({ product }: { product: Product }) {
  const { locale, t, money, add } = useStore();
  const router = useRouter();
  const [qty, setQty] = useState(1);
  const n = (v: number) => (locale === "bn" ? toBanglaDigits(v) : String(v));

  return (
    <div className="mt-6">
      <Link href="/" className="text-sm text-stone-500 hover:text-stone-900">← {t("back")}</Link>
      <div className="mt-4 grid gap-8 md:grid-cols-2 md:gap-12">
        <div className="relative aspect-square overflow-hidden rounded-3xl border border-stone-200 bg-stone-100">
          <Image src={product.image} alt={product.name[locale]} fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="flex flex-col">
          <h1 className="text-3xl font-semibold leading-tight tracking-tight">{product.name[locale]}</h1>
          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-3xl font-semibold text-emerald-800">{money(product.price)}</span>
            {product.comparePrice && <span className="text-lg text-stone-400 line-through">{money(product.comparePrice)}</span>}
          </div>
          <p className="mt-5 leading-relaxed text-stone-600">{product.description[locale]}</p>

          {product.inStock ? (
            <>
              <div className="mt-8 flex items-center gap-3">
                <span className="text-sm text-stone-500">{t("qty")}</span>
                <div className="flex items-center rounded-full border border-stone-300 bg-white">
                  <button aria-label="−" className="h-10 w-10 text-lg" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
                  <span className="w-8 text-center font-medium">{n(qty)}</span>
                  <button aria-label="+" className="h-10 w-10 text-lg" onClick={() => setQty((q) => Math.min(storeConfig.maxQtyPerItem, q + 1))}>+</button>
                </div>
              </div>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  onClick={() => add(product.slug, qty)}
                  className="flex-1 rounded-full border border-emerald-800 px-6 py-3.5 font-medium text-emerald-800 transition hover:bg-emerald-50"
                >
                  {t("addToCart")}
                </button>
                <button
                  onClick={() => {
                    add(product.slug, qty);
                    router.push("/checkout");
                  }}
                  className="flex-1 rounded-full bg-emerald-800 px-6 py-3.5 font-medium text-white transition hover:bg-emerald-900"
                >
                  {t("buyNow")}
                </button>
              </div>
            </>
          ) : (
            <p className="mt-8 rounded-2xl bg-stone-100 px-4 py-3 font-medium text-stone-500">{t("outOfStock")}</p>
          )}

          <div className="mt-8 rounded-2xl border border-stone-200 bg-white p-4 text-sm text-stone-600">
            <p className="font-medium text-stone-900">💵 {t("cod")}</p>
            <p className="mt-1">{t("codNote")}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
