"use client";

import { storeConfig } from "../../store.config";
import { useStore } from "./StoreProvider";

export function Footer() {
  const { locale } = useStore();
  return (
    <footer className="mt-20 border-t border-stone-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-stone-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          © {new Date().getFullYear()} {storeConfig.name[locale]} · {storeConfig.contact.phone} · {storeConfig.contact.email}
        </p>
        <p>
          Built with{" "}
          <a className="underline decoration-stone-300 underline-offset-4 hover:text-stone-800" href="https://github.com/designerfaisal3/bd-shop-starter">
            bd-shop-starter
          </a>
        </p>
      </div>
    </footer>
  );
}
