"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { properties } from "@/lib/data";
import { PropertyType } from "@/lib/types";
import PropertyCard from "@/components/PropertyCard";
import Filters, { FilterState } from "@/components/Filters";
import MapView from "@/components/MapView";
import EmptyState from "@/components/EmptyState";
import { GridSkeleton, ListRowSkeleton } from "@/components/Skeletons";
import { Grid, List, Map as MapIcon, Sliders, Search, X, Compass } from "@/components/icons";

const MAX = 4500000;

export default function SearchClient() {
  const params = useSearchParams();
  const intent = params.get("intent");

  const [query, setQuery] = useState(params.get("q") ?? "");
  const [debounced, setDebounced] = useState(query);
  const [filters, setFilters] = useState<FilterState>({
    minPrice: Number(params.get("min")) || 0,
    maxPrice: Number(params.get("max")) || MAX,
    types: (params.get("types")?.split(",").filter(Boolean) as PropertyType[]) ?? [],
    beds: Number(params.get("beds")) || 0,
    baths: 0,
  });
  const [sort, setSort] = useState<"relevance" | "price-asc" | "price-desc" | "newest">("relevance");
  const [view, setView] = useState<"grid" | "list" | "map">("grid");
  const [areaIds, setAreaIds] = useState<string[] | null>(null);
  const [selectedId, setSelectedId] = useState<string | undefined>();
  const [mobileFilters, setMobileFilters] = useState(false);
  const [loading, setLoading] = useState(false);

  // Debounced query
  useEffect(() => {
    const t = setTimeout(() => setDebounced(query), 250);
    return () => clearTimeout(t);
  }, [query]);

  // Simulate skeleton on any filter/search change for perceived performance
  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 420);
    return () => clearTimeout(t);
  }, [debounced, filters, sort, areaIds]);

  const update = (next: Partial<FilterState>) =>
    setFilters((f) => ({ ...f, ...next }));

  const clearFilters = () =>
    setFilters({ minPrice: 0, maxPrice: MAX, types: [], beds: 0, baths: 0 });

  const results = useMemo(() => {
    let r = properties.filter((p) => {
      if (debounced) {
        const hay = `${p.title} ${p.neighborhood} ${p.city} ${p.state} ${p.type}`.toLowerCase();
        if (!hay.includes(debounced.toLowerCase())) return false;
      }
      if (p.price < filters.minPrice || p.price > filters.maxPrice) return false;
      if (filters.types.length && !filters.types.includes(p.type)) return false;
      if (p.beds < filters.beds) return false;
      if (p.baths < filters.baths) return false;
      if (areaIds && areaIds.length && !areaIds.includes(p.id)) return false;
      return true;
    });
    if (sort === "price-asc") r = [...r].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") r = [...r].sort((a, b) => b.price - a.price);
    if (sort === "newest") r = [...r].sort((a, b) => a.listedDaysAgo - b.listedDaysAgo);
    return r;
  }, [debounced, filters, sort, areaIds]);

  const selected = selectedId ? properties.find((p) => p.id === selectedId) : undefined;

  return (
    <div className="container-page py-6">
      {/* Intent banner */}
      {intent === "sell" ? (
        <div className="mb-6 flex flex-col items-start justify-between gap-3 rounded-2xl bg-brand-50 p-5 ring-1 ring-brand/15 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-brand">Thinking of selling?</p>
            <p className="text-sm text-ink-soft">
              Get a free, AI-generated estimate for your home in under a minute.
            </p>
          </div>
          <button className="btn-primary">Get my estimate</button>
        </div>
      ) : null}

      {/* Top toolbar */}
      <div className="mb-5 flex flex-col gap-3">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          {/* location search (preserves filters) */}
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-faint" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by city, neighborhood, or type…"
              className="field py-3 pl-11"
              aria-label="Search location"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-faint hover:text-ink"
                aria-label="Clear search"
              >
                <X className="h-5 w-5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <label className="sr-only" htmlFor="sort">Sort</label>
            <select
              id="sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as typeof sort)}
              className="field w-auto py-3"
            >
              <option value="relevance">Recommended</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="newest">Newest first</option>
            </select>

            {/* Mobile filter toggle */}
            <button
              onClick={() => setMobileFilters((v) => !v)}
              className="btn-ghost lg:hidden"
            >
              <Sliders className="h-4 w-4" /> Filters
            </button>

            {/* View toggle */}
            <div className="hidden items-center rounded-xl bg-surface-tint p-1 sm:flex">
              <button
                onClick={() => setView("grid")}
                className={`grid h-9 w-9 place-items-center rounded-lg ${
                  view === "grid" ? "bg-white text-brand shadow-soft" : "text-ink-muted"
                }`}
                aria-label="Grid view"
              >
                <Grid className="h-5 w-5" />
              </button>
              <button
                onClick={() => setView("list")}
                className={`grid h-9 w-9 place-items-center rounded-lg ${
                  view === "list" ? "bg-white text-brand shadow-soft" : "text-ink-muted"
                }`}
                aria-label="List view"
              >
                <List className="h-5 w-5" />
              </button>
              <button
                onClick={() => setView("map")}
                className={`grid h-9 w-9 place-items-center rounded-lg ${
                  view === "map" ? "bg-white text-brand shadow-soft" : "text-ink-muted"
                }`}
                aria-label="Map view"
              >
                <MapIcon className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        <p className="text-sm text-ink-muted">
          <span className="font-semibold text-ink">{results.length}</span>{" "}
          {results.length === 1 ? "home" : "homes"}
          {areaIds && areaIds.length > 0 && " in drawn area"}
          {debounced && ` for “${debounced}”`}
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        {/* Filters: desktop */}
        <div className="hidden lg:block">
          <Filters
            filters={filters}
            onChange={update}
            onClear={clearFilters}
            resultCount={results.length}
          />
        </div>

        {/* Filters: mobile sheet */}
        {mobileFilters && (
          <div className="lg:hidden">
            <Filters
              filters={filters}
              onChange={update}
              onClear={clearFilters}
              resultCount={results.length}
            />
          </div>
        )}

        {/* Results */}
        <div>
          {view === "map" ? (
            <div className="space-y-4">
              <div className="h-[460px]">
                <MapView
                  properties={results}
                  selectedId={selectedId}
                  onSelect={setSelectedId}
                  onAreaSelect={setAreaIds}
                />
              </div>
              {selected && (
                <PropertyCard property={selected} />
              )}
            </div>
          ) : loading ? (
            view === "grid" ? (
              <GridSkeleton count={6} />
            ) : (
              <div className="space-y-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <ListRowSkeleton key={i} />
                ))}
              </div>
            )
          ) : results.length === 0 ? (
            <EmptyState
              onRetry={() => {
                clearFilters();
                setQuery("");
                setAreaIds(null);
              }}
            />
          ) : view === "grid" ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((p) => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {results.map((p) => (
                <PropertyCard key={p.id} property={p} variant="list" />
              ))}
            </div>
          )}
        </div>
      </div>

      {intent !== "sell" && (
        <div className="mt-10 flex items-center gap-3 rounded-2xl bg-surface-tint p-4 text-sm text-ink-soft">
          <Compass className="h-5 w-5 text-brand" />
          Filters stay saved when you change location — your perfect home won&apos;t slip away.
        </div>
      )}
    </div>
  );
}
