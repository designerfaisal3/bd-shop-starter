"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { storeConfig } from "../../store.config";
import { t as translate, type Locale } from "@/lib/i18n";
import { formatTaka } from "@/lib/bd";
import type { CartLine } from "@/lib/order";

interface StoreCtx {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (key: string) => string;
  money: (n: number) => string;
  cart: CartLine[];
  count: number;
  add: (slug: string, qty?: number) => void;
  setQty: (slug: string, qty: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
  ready: boolean;
}

const Ctx = createContext<StoreCtx | null>(null);

function read<T>(key: string, fallback: T): T {
  try {
    const v = localStorage.getItem(key);
    return v ? (JSON.parse(v) as T) : fallback;
  } catch {
    return fallback;
  }
}
function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage may be unavailable */
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(storeConfig.defaultLocale);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setLocaleState(read<Locale>("bdshop.locale", storeConfig.defaultLocale));
    setCart(read<CartLine[]>("bdshop.cart", []));
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) write("bdshop.cart", cart);
  }, [cart, ready]);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    write("bdshop.locale", l);
  }, []);

  const max = storeConfig.maxQtyPerItem;
  const add = useCallback(
    (slug: string, qty = 1) =>
      setCart((c) => {
        const found = c.find((l) => l.slug === slug);
        if (found) return c.map((l) => (l.slug === slug ? { ...l, qty: Math.min(max, l.qty + qty) } : l));
        return [...c, { slug, qty: Math.min(max, qty) }];
      }),
    [max],
  );
  const setQty = useCallback(
    (slug: string, qty: number) =>
      setCart((c) => (qty <= 0 ? c.filter((l) => l.slug !== slug) : c.map((l) => (l.slug === slug ? { ...l, qty: Math.min(max, qty) } : l)))),
    [max],
  );
  const remove = useCallback((slug: string) => setCart((c) => c.filter((l) => l.slug !== slug)), []);
  const clear = useCallback(() => setCart([]), []);

  const value = useMemo<StoreCtx>(
    () => ({
      locale,
      setLocale,
      t: (k) => translate(k, locale),
      money: (n) => formatTaka(n, locale),
      cart,
      count: cart.reduce((s, l) => s + l.qty, 0),
      add,
      setQty,
      remove,
      clear,
      ready,
    }),
    [locale, setLocale, cart, add, setQty, remove, clear, ready],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useStore must be used inside <StoreProvider>");
  return ctx;
}
