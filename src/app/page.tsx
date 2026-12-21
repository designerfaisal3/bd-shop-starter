"use client";

import { storeConfig } from "../../store.config";
import { products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { useStore } from "@/components/StoreProvider";

export default function Home() {
  const { locale, t, money } = useStore();
  const perks = [
    { icon: "🚚", text: t("allBd") },
    { icon: "💵", text: t("cod") },
    { icon: "🔍", text: t("easyReturn") },
  ];
  return (
    <>
      <section className="relative mt-6 overflow-hidden rounded-3xl bg-emerald-900 px-6 py-12 text-white sm:px-12 sm:py-16">
        <div aria-hidden className="absolute -right-24 -top-28 h-48 w-48 rounded-full bg-rose-600/90 sm:-right-20 sm:-top-24 sm:h-72 sm:w-72" />
        <div aria-hidden className="absolute -bottom-40 -right-10 h-64 w-64 rounded-full bg-emerald-700/60 sm:-bottom-32 sm:right-24" />
        <div className="relative max-w-xl">
          <p className="mb-3 inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-medium tracking-wide text-emerald-100">
            {storeConfig.delivery.freeOver !== null &&
              `${t("freeOver")} ${money(storeConfig.delivery.freeOver)} ${t("freeOverSuffix")}`.trim()}
          </p>
          <h1 className="text-3xl font-semibold leading-tight sm:text-5xl">{storeConfig.name[locale]}</h1>
          <p className="mt-3 text-base text-emerald-100 sm:text-lg">{storeConfig.tagline[locale]}</p>
          <a href="#products" className="mt-7 inline-block rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-stone-900 transition hover:bg-amber-300">
            {t("buyNow")}
          </a>
        </div>
      </section>

      <ul className="mt-6 grid gap-3 sm:grid-cols-3">
        {perks.map((p) => (
          <li key={p.text} className="flex items-center gap-3 rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm font-medium text-stone-700">
            <span aria-hidden className="text-xl">{p.icon}</span>
            {p.text}
          </li>
        ))}
      </ul>

      <section id="products" className="mt-12 scroll-mt-24">
        <h2 className="mb-5 text-2xl font-semibold tracking-tight">{t("products")}</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </>
  );
}
