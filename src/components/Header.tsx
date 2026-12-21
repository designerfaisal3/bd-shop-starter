"use client";

import Link from "next/link";
import { storeConfig } from "../../store.config";
import { useStore } from "./StoreProvider";
import { toBanglaDigits } from "@/lib/bd";

export function Header() {
  const { locale, setLocale, t, count, ready } = useStore();
  const shown = locale === "bn" ? toBanglaDigits(count) : String(count);
  return (
    <header className="sticky top-0 z-20 border-b border-stone-200/80 bg-white/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span aria-hidden className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-800 text-lg font-bold text-white">
            {locale === "bn" ? "ন" : "N"}
          </span>
          <span className="text-lg font-semibold tracking-tight text-stone-900">{storeConfig.name[locale]}</span>
        </Link>
        <nav className="flex items-center gap-2 sm:gap-3">
          <div className="flex rounded-full border border-stone-200 p-0.5 text-sm" role="group" aria-label="Language">
            {(["en", "bn"] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLocale(l)}
                aria-pressed={locale === l}
                className={`rounded-full px-3 py-1 transition ${locale === l ? "bg-stone-900 text-white" : "text-stone-600 hover:text-stone-900"}`}
              >
                {l === "en" ? "EN" : "বাং"}
              </button>
            ))}
          </div>
          <Link
            href="/cart"
            className="relative flex items-center gap-2 rounded-full bg-emerald-800 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-900"
          >
            <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
              <path d="M3 6h18" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <span className="hidden sm:inline">{t("cart")}</span>
            {ready && count > 0 && (
              <span className="grid min-w-5 place-items-center rounded-full bg-amber-400 px-1.5 text-xs font-bold text-stone-900">{shown}</span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}
