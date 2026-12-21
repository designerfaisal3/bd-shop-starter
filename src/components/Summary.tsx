"use client";

import Image from "next/image";
import { products } from "@/data/products";
import { useStore } from "./StoreProvider";
import { toBanglaDigits } from "@/lib/bd";

export function useCartTotals() {
  const { cart } = useStore();
  const lines = cart
    .map((l) => ({ ...l, product: products.find((p) => p.slug === l.slug) }))
    .filter((l): l is typeof l & { product: NonNullable<typeof l.product> } => Boolean(l.product));
  const subtotal = lines.reduce((s, l) => s + l.product.price * l.qty, 0);
  return { lines, subtotal };
}

export function SummaryLines() {
  const { locale, money } = useStore();
  const { lines } = useCartTotals();
  return (
    <ul className="divide-y divide-stone-100">
      {lines.map((l) => (
        <li key={l.slug} className="flex items-center gap-3 py-3">
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-stone-100">
            <Image src={l.product.image} alt="" fill sizes="48px" className="object-cover" />
          </div>
          <p className="min-w-0 flex-1 truncate text-sm">
            {l.product.name[locale]} <span className="text-stone-400">× {locale === "bn" ? toBanglaDigits(l.qty) : l.qty}</span>
          </p>
          <span className="text-sm font-medium">{money(l.product.price * l.qty)}</span>
        </li>
      ))}
    </ul>
  );
}
