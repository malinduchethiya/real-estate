"use client";

import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { neighborhoods } from "@/lib/data";
import { PropertyType } from "@/lib/types";
import { Search, MapPin, ChevronDown, X } from "./icons";
import PriceRangeSlider from "./PriceRangeSlider";

const TYPES: PropertyType[] = [
  "House",
  "Condo",
  "Townhouse",
  "Penthouse",
  "Villa",
  "Apartment",
];
const PRICE_MIN = 0;
const PRICE_MAX = 4500000;
const BEDS = [0, 1, 2, 3, 4, 5];

type Menu = "location" | "price" | "type" | "beds" | null;

export default function HeroSearch({ intent = "buy" }: { intent?: "buy" | "sell" }) {
  const router = useRouter();
  const [menu, setMenu] = useState<Menu>(null);
  const [query, setQuery] = useState("");
  const [price, setPrice] = useState<[number, number]>([400000, 3500000]);
  const [types, setTypes] = useState<PropertyType[]>([]);
  const [beds, setBeds] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);

  const suggestions = useMemo(() => {
    if (!query) return neighborhoods.slice(0, 6);
    const q = query.toLowerCase();
    return neighborhoods
      .filter((n) => n.toLowerCase().includes(q))
      .slice(0, 6);
  }, [query]);

  const toggleType = (t: PropertyType) =>
    setTypes((prev) =>
      prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]
    );

  const submit = () => {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (price[0] > PRICE_MIN) params.set("min", String(price[0]));
    if (price[1] < PRICE_MAX) params.set("max", String(price[1]));
    if (types.length) params.set("types", types.join(","));
    if (beds > 0) params.set("beds", String(beds));
    if (intent === "sell") params.set("intent", "sell");
    router.push(`/search?${params.toString()}`);
  };

  const typeLabel =
    types.length === 0 ? "Any type" : `${types.length} type${types.length > 1 ? "s" : ""}`;
  const bedsLabel = beds === 0 ? "Any beds" : `${beds}+ beds`;
  const priceLabel = `$${Math.round(price[0] / 1000)}k – $${Math.round(price[1] / 1000)}k`;

  return (
    <div className="relative" ref={wrapRef}>
      {menu && (
        <div
          className="fixed inset-0 z-30"
          onClick={() => setMenu(null)}
          aria-hidden
        />
      )}

      <div className="grid grid-cols-1 gap-2 rounded-2xl bg-white p-2 shadow-float ring-1 ring-line/70 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_auto]">
        {/* Location */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setMenu(menu === "location" ? null : "location")}
            className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-3 text-left transition hover:bg-surface-tint"
          >
            <MapPin className="h-5 w-5 text-brand" />
            <span className="min-w-0">
              <span className="block text-[11px] font-semibold uppercase tracking-wide text-ink-faint">
                Location
              </span>
              <span className="block truncate text-sm font-medium text-ink">
                {query || "City or neighborhood"}
              </span>
            </span>
          </button>
          {menu === "location" && (
            <div className="absolute left-0 top-[calc(100%+8px)] z-40 w-72 rounded-2xl bg-white p-2 shadow-float ring-1 ring-line">
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search areas…"
                className="field mb-2"
              />
              <ul className="max-h-60 overflow-auto">
                {suggestions.length === 0 && (
                  <li className="px-3 py-2 text-sm text-ink-muted">No matches</li>
                )}
                {suggestions.map((s) => (
                  <li key={s}>
                    <button
                      type="button"
                      onClick={() => {
                        setQuery(s);
                        setMenu(null);
                      }}
                      className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-ink hover:bg-surface-tint"
                    >
                      <MapPin className="h-4 w-4 text-ink-faint" />
                      {s}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Price */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setMenu(menu === "price" ? null : "price")}
            className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-3 text-left transition hover:bg-surface-tint"
          >
            <span className="min-w-0">
              <span className="block text-[11px] font-semibold uppercase tracking-wide text-ink-faint">
                Price
              </span>
              <span className="block truncate text-sm font-medium text-ink">
                {priceLabel}
              </span>
            </span>
            <ChevronDown className="ml-auto h-4 w-4 text-ink-faint" />
          </button>
          {menu === "price" && (
            <div className="absolute left-0 top-[calc(100%+8px)] z-40 w-80 rounded-2xl bg-white p-4 shadow-float ring-1 ring-line">
              <PriceRangeSlider
                min={PRICE_MIN}
                max={PRICE_MAX}
                step={50000}
                value={price}
                onChange={setPrice}
              />
              <div className="mt-4 flex justify-end">
                <button className="btn-ghost" onClick={() => setMenu(null)}>
                  Done
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Type */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setMenu(menu === "type" ? null : "type")}
            className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-3 text-left transition hover:bg-surface-tint"
          >
            <span className="min-w-0">
              <span className="block text-[11px] font-semibold uppercase tracking-wide text-ink-faint">
                Type
              </span>
              <span className="block truncate text-sm font-medium text-ink">
                {typeLabel}
              </span>
            </span>
            <ChevronDown className="ml-auto h-4 w-4 text-ink-faint" />
          </button>
          {menu === "type" && (
            <div className="absolute left-0 top-[calc(100%+8px)] z-40 w-56 rounded-2xl bg-white p-2 shadow-float ring-1 ring-line">
              {TYPES.map((t) => {
                const on = types.includes(t);
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => toggleType(t)}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm text-ink hover:bg-surface-tint"
                  >
                    {t}
                    <span
                      className={`grid h-5 w-5 place-items-center rounded-md border ${
                        on ? "border-brand bg-brand text-white" : "border-line"
                      }`}
                    >
                      {on && <X className="h-3.5 w-3.5" />}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Beds */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setMenu(menu === "beds" ? null : "beds")}
            className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-3 text-left transition hover:bg-surface-tint"
          >
            <span className="min-w-0">
              <span className="block text-[11px] font-semibold uppercase tracking-wide text-ink-faint">
                Beds
              </span>
              <span className="block truncate text-sm font-medium text-ink">
                {bedsLabel}
              </span>
            </span>
            <ChevronDown className="ml-auto h-4 w-4 text-ink-faint" />
          </button>
          {menu === "beds" && (
            <div className="absolute left-0 top-[calc(100%+8px)] z-40 w-44 rounded-2xl bg-white p-2 shadow-float ring-1 ring-line">
              {BEDS.map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => {
                    setBeds(b);
                    setMenu(null);
                  }}
                  className={`flex w-full items-center rounded-lg px-3 py-2 text-left text-sm ${
                    beds === b ? "bg-brand-50 font-semibold text-brand" : "text-ink hover:bg-surface-tint"
                  }`}
                >
                  {b === 0 ? "Any beds" : `${b}+ beds`}
                </button>
              ))}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={submit}
          className="btn-primary h-full justify-center px-6 text-base lg:px-7"
        >
          <Search className="h-5 w-5" />
          <span className="hidden sm:inline">Search</span>
        </button>
      </div>
    </div>
  );
}
