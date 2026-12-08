"use client";

import { Property } from "@/lib/types";
import { Sparkles, Check, MapPin } from "./icons";

export default function AISummary({ property }: { property: Property }) {
  const { aiSummary } = property;
  return (
    <section className="rounded-2xl bg-gradient-to-br from-brand-50 to-white p-5 ring-1 ring-brand/10">
      <div className="flex items-center gap-2">
        <span className="grid h-7 w-7 place-items-center rounded-lg bg-brand text-white">
          <Sparkles className="h-4 w-4" />
        </span>
        <h3 className="text-base font-bold text-ink">AI summary</h3>
        <span className="ml-auto rounded-full bg-white px-2 py-0.5 text-[11px] font-medium text-ink-muted ring-1 ring-line">
          Generated
        </span>
      </div>

      <ul className="mt-4 space-y-2">
        {aiSummary.highlights.map((h) => (
          <li key={h} className="flex items-start gap-2 text-sm text-ink-soft">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
            <span>{h}</span>
          </li>
        ))}
      </ul>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl bg-white/70 p-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-ink-faint">
            Layout
          </p>
          <p className="mt-1 text-sm text-ink-soft">{aiSummary.layout}</p>
        </div>
        <div className="rounded-xl bg-white/70 p-3">
          <p className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-ink-faint">
            <MapPin className="h-3.5 w-3.5" /> Neighborhood
          </p>
          <p className="mt-1 text-sm text-ink-soft">{aiSummary.neighborhood}</p>
        </div>
      </div>
    </section>
  );
}
