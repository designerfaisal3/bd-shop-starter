import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource/hind-siliguri/bengali-400.css";
import "@fontsource/hind-siliguri/bengali-500.css";
import "@fontsource/hind-siliguri/bengali-600.css";
import "@fontsource/hind-siliguri/bengali-700.css";
import { storeConfig } from "../../store.config";
import { StoreProvider } from "@/components/StoreProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: storeConfig.name.en, template: `%s · ${storeConfig.name.en}` },
  description: storeConfig.tagline.en,
};

export const viewport: Viewport = { themeColor: "#065f46" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={storeConfig.defaultLocale}>
      <body className="min-h-dvh font-sans antialiased">
        <StoreProvider>
          <Header />
          <main className="mx-auto max-w-6xl px-4 sm:px-6">{children}</main>
          <Footer />
        </StoreProvider>
      </body>
    </html>
  );
}
