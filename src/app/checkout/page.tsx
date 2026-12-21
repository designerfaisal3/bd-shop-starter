"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { useStore } from "@/components/StoreProvider";
import { SummaryLines, useCartTotals } from "@/components/Summary";
import { districts, findDistrict, deliveryZone, parseBdPhone } from "@/lib/bd";
import { deliveryCharge, type FieldErrors } from "@/lib/order";

const input =
  "w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-base outline-none transition placeholder:text-stone-400 focus:border-emerald-700 focus:ring-4 focus:ring-emerald-700/10";

function Field({ label, error, htmlFor, children }: { label: string; error?: string; htmlFor: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-stone-700">{label}</label>
      {children}
      {error && <p className="mt-1.5 text-sm text-rose-600" role="alert">{error}</p>}
    </div>
  );
}

export default function CheckoutPage() {
  const { locale, t, money, cart, clear, ready } = useStore();
  const { lines, subtotal } = useCartTotals();
  const router = useRouter();

  const [form, setForm] = useState({ name: "", phone: "", district: "", upazila: "", address: "", note: "" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const value = e.target.value;
    setForm((f) => ({ ...f, [k]: value, ...(k === "district" ? { upazila: "" } : {}) }));
    setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const district = findDistrict(form.district);
  const phone = parseBdPhone(form.phone);
  const zone = form.district && form.upazila ? deliveryZone(form.district, form.upazila) : null;
  const delivery = zone ? deliveryCharge(zone, subtotal) : null;
  const label = (x: { name: string; bn: string }) => (locale === "bn" ? x.bn : x.name);
  const sortedDistricts = useMemo(
    () => [...districts].sort((a, b) => (locale === "bn" ? a.bn.localeCompare(b.bn, "bn") : a.name.localeCompare(b.name))),
    [locale],
  );

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setServerError("");
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...form, payment: "cod", items: cart }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.errors) setErrors(data.errors);
        else setServerError("server_error");
        return;
      }
      sessionStorage.setItem("bdshop.lastOrder", JSON.stringify(data.order));
      clear();
      router.push(`/order?id=${encodeURIComponent(data.order.id)}`);
    } catch {
      setServerError("server_error");
    } finally {
      setSubmitting(false);
    }
  }

  if (!ready) return null;
  if (lines.length === 0)
    return (
      <div className="mx-auto mt-20 max-w-md text-center">
        <p className="text-lg text-stone-600">{t("emptyCart")}</p>
        <Link href="/" className="mt-6 inline-block rounded-full bg-emerald-800 px-6 py-3 text-sm font-medium text-white">{t("continueShopping")}</Link>
      </div>
    );

  const err = (k: keyof FieldErrors) => (errors[k] ? t(errors[k]!) : undefined);

  return (
    <form onSubmit={submit} noValidate className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
      <section className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-7">
        <h1 className="text-2xl font-semibold tracking-tight">{t("yourDetails")}</h1>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <Field label={t("fullName")} htmlFor="name" error={err("name")}>
            <input id="name" autoComplete="name" className={input} value={form.name} onChange={set("name")} />
          </Field>
          <Field label={t("mobile")} htmlFor="phone" error={err("phone")}>
            <input id="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="01XXXXXXXXX" className={input} value={form.phone} onChange={set("phone")} />
            {phone.valid && <p className="mt-1.5 text-xs text-emerald-700">✓ {phone.operator}</p>}
          </Field>
          <Field label={t("district")} htmlFor="district" error={err("district")}>
            <select id="district" className={input} value={form.district} onChange={set("district")}>
              <option value="">{t("selectDistrict")}</option>
              {sortedDistricts.map((d) => (
                <option key={d.id} value={d.name}>{label(d)}</option>
              ))}
            </select>
          </Field>
          <Field label={t("upazila")} htmlFor="upazila" error={err("upazila")}>
            <select id="upazila" className={input} value={form.upazila} onChange={set("upazila")} disabled={!district}>
              <option value="">{t("selectUpazila")}</option>
              {district?.upazilas.map((u) => (
                <option key={u.name} value={u.name}>{label(u)}</option>
              ))}
            </select>
          </Field>
          <div className="sm:col-span-2">
            <Field label={t("address")} htmlFor="address" error={err("address")}>
              <textarea id="address" rows={2} autoComplete="street-address" placeholder={t("addressHint")} className={input} value={form.address} onChange={set("address")} />
            </Field>
          </div>
          <div className="sm:col-span-2">
            <Field label={t("note")} htmlFor="note">
              <input id="note" className={input} value={form.note} onChange={set("note")} />
            </Field>
          </div>
        </div>

        <h2 className="mt-8 text-lg font-semibold">{t("payment")}</h2>
        <label className="mt-3 flex cursor-pointer items-start gap-3 rounded-xl border-2 border-emerald-700 bg-emerald-50/60 p-4">
          <input type="radio" name="payment" defaultChecked className="mt-1 accent-emerald-800" />
          <span>
            <span className="block font-medium">💵 {t("cod")}</span>
            <span className="text-sm text-stone-600">{t("codNote")}</span>
          </span>
        </label>
        {err("payment") && <p className="mt-1.5 text-sm text-rose-600">{err("payment")}</p>}
      </section>

      <aside className="h-fit rounded-2xl border border-stone-200 bg-white p-5 lg:sticky lg:top-24">
        <h2 className="font-semibold">{t("orderSummary")}</h2>
        <SummaryLines />
        <dl className="mt-2 space-y-2 border-t border-stone-200 pt-4 text-sm">
          <div className="flex justify-between">
            <dt className="text-stone-600">{t("subtotal")}</dt>
            <dd>{money(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-stone-600">
              {t("delivery")}
              {zone && <span className="block text-xs text-stone-400">{t(`zone_${zone}`)}</span>}
            </dt>
            <dd>{delivery === null ? "—" : delivery === 0 ? t("free") : money(delivery)}</dd>
          </div>
          <div className="flex justify-between border-t border-stone-200 pt-3 text-base font-semibold">
            <dt>{t("total")}</dt>
            <dd>{money(subtotal + (delivery ?? 0))}</dd>
          </div>
        </dl>
        {(errors.items || serverError) && (
          <p className="mt-3 rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700" role="alert">{t(errors.items ?? serverError)}</p>
        )}
        <button
          type="submit"
          disabled={submitting}
          className="mt-5 w-full rounded-full bg-emerald-800 py-3.5 font-medium text-white transition hover:bg-emerald-900 disabled:opacity-60"
        >
          {submitting ? t("placing") : `${t("placeOrder")} · ${money(subtotal + (delivery ?? 0))}`}
        </button>
      </aside>
    </form>
  );
}
