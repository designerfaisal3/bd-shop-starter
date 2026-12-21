"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/data/products";
import { useStore } from "./StoreProvider";
import { toBanglaDigits } from "@/lib/bd";

export function ProductCard({ product }: { product: Product }) {
  const { locale, t, money, add } = useStore();
  const [added, setAdded] = useState(false);
  const off = product.comparePrice ? Math.round((1 - product.price / product.comparePrice) * 100) : 0;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-stone-200/70">
      <Link href={`/product/${product.slug}`} className="relative block aspect-square overflow-hidden bg-stone-100">
        <Image
          src={product.image}
          alt={product.name[locale]}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        {off > 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-rose-600 px-2.5 py-1 text-xs font-semibold text-white">−{locale === "bn" ? toBanglaDigits(off) : off}%</span>
        )}
        {!product.inStock && (
          <span className="absolute inset-x-3 bottom-3 rounded-full bg-stone-900/80 py-1 text-center text-xs font-medium text-white">
            {t("outOfStock")}
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <Link href={`/product/${product.slug}`} className="font-medium leading-snug text-stone-900 hover:text-emerald-800">
          {product.name[locale]}
        </Link>
        <div className="mt-auto flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-semibold text-stone-900">{money(product.price)}</span>
            {product.comparePrice && <span className="text-sm text-stone-400 line-through">{money(product.comparePrice)}</span>}
          </div>
          <button
            disabled={!product.inStock}
            onClick={() => {
              add(product.slug);
              setAdded(true);
              setTimeout(() => setAdded(false), 1200);
            }}
            className="rounded-full border border-emerald-800 px-3.5 py-1.5 text-sm font-medium text-emerald-800 transition hover:bg-emerald-800 hover:text-white disabled:cursor-not-allowed disabled:border-stone-200 disabled:text-stone-400 disabled:hover:bg-transparent"
          >
            {added ? `✓ ${t("added")}` : t("addToCart")}
          </button>
        </div>
      </div>
    </article>
  );
}
