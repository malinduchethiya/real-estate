"use client";

import { PropertyType } from "@/lib/types";
import { X } from "./icons";
import PriceRangeSlider from "./PriceRangeSlider";

const TYPES: PropertyType[] = [
  "House",
  "Condo",
  "Townhouse",
  "Penthouse",
  "Villa",
  "Apartment",
];
const BEDS = [0, 1, 2, 3, 4, 5];

export interface FilterState {
  minPrice: number;
  maxPrice: number;
  types: PropertyType[];
  beds: number;
  baths: number;
}

export default function Filters({
  filters,
  onChange,
  onClear,
  resultCount,
}: {
  filters: FilterState;
  onChange: (next: Partial<FilterState>) => void;
  onClear: () => void;
  resultCount: number;
}) {
  const toggleType = (t: PropertyType) =>
    onChange({
      types: filters.types.includes(t)
        ? filters.types.filter((x) => x !== t)
        : [...filters.types, t],
    });

  const dirty =
    filters.types.length > 0 ||
    filters.beds > 0 ||
    filters.baths > 0 ||
    filters.minPrice > 0 ||
    filters.maxPrice < 4500000;

  return (
    <aside className="lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto lg:pr-1 no-scrollbar">
      <div className="card p-5">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold uppercase tracking-wide text-ink">
            Filters
          </h3>
          {dirty && (
            <button
              onClick={onClear}
              className="inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline"
            >
              <X className="h-3.5 w-3.5" /> Clear
            </button>
          )}
        </div>

        {/* Price */}
        <div className="mt-5 border-t border-line/80 pt-5">
          <p className="mb-3 text-sm font-semibold text-ink">Price range</p>
          <PriceRangeSlider
            min={0}
            max={4500000}
            step={50000}
            value={[filters.minPrice, filters.maxPrice]}
            onChange={([lo, hi]) =>
              onChange({ minPrice: lo, maxPrice: hi })
            }
          />
        </div>

        {/* Type */}
        <div className="mt-5 border-t border-line/80 pt-5">
          <p className="mb-3 text-sm font-semibold text-ink">Property type</p>
          <div className="flex flex-wrap gap-2">
            {TYPES.map((t) => {
              const on = filters.types.includes(t);
              return (
                <button
                  key={t}
                  onClick={() => toggleType(t)}
                  className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${
                    on
                      ? "bg-brand text-white shadow-soft"
                      : "bg-surface-tint text-ink-soft hover:bg-line"
                  }`}
                >
                  {t}
                </button>
              );
            })}
          </div>
        </div>

        {/* Beds */}
        <div className="mt-5 border-t border-line/80 pt-5">
          <p className="mb-3 text-sm font-semibold text-ink">Minimum beds</p>
          <div className="flex flex-wrap gap-2">
            {BEDS.map((b) => (
              <button
                key={b}
                onClick={() => onChange({ beds: b })}
                className={`h-10 w-12 rounded-xl text-sm font-semibold transition ${
                  filters.beds === b
                    ? "bg-ink text-white"
                    : "bg-surface-tint text-ink-soft hover:bg-line"
                }`}
              >
                {b === 0 ? "Any" : `${b}+`}
              </button>
            ))}
          </div>
        </div>

        {/* Baths */}
        <div className="mt-5 border-t border-line/80 pt-5">
          <p className="mb-3 text-sm font-semibold text-ink">Minimum baths</p>
          <div className="flex flex-wrap gap-2">
            {[0, 1, 2, 3, 4].map((b) => (
              <button
                key={b}
                onClick={() => onChange({ baths: b })}
                className={`h-10 w-12 rounded-xl text-sm font-semibold transition ${
                  filters.baths === b
                    ? "bg-ink text-white"
                    : "bg-surface-tint text-ink-soft hover:bg-line"
                }`}
              >
                {b === 0 ? "Any" : `${b}+`}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 rounded-xl bg-surface-tint p-3 text-center text-sm text-ink-muted">
          <span className="font-bold text-ink">{resultCount}</span> home
          {resultCount === 1 ? "" : "s"} match your filters
        </div>
      </div>
    </aside>
  );
}
