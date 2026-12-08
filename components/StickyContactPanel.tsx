"use client";

import { useState } from "react";
import { Property } from "@/lib/types";
import { formatPrice } from "@/lib/data";
import {
  Calendar,
  Shield,
  Star,
  Check,
  Heart,
} from "./icons";
import { useFavorites } from "@/lib/favorites";

export default function StickyContactPanel({ property }: { property: Property }) {
  const { agent, price, id } = property;
  const { isFavorite, toggle } = useFavorites();
  const fav = isFavorite(id);
  const [tour, setTour] = useState(false);

  const body = (
    <>
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs text-ink-muted">List price</p>
          <p className="text-2xl font-bold text-ink">{formatPrice(price)}</p>
        </div>
        <p className="text-right text-xs text-ink-muted">
          {property.pricePerSqft ? `$${property.pricePerSqft}/sqft` : ""}
        </p>
      </div>

      <button onClick={() => setTour(true)} className="btn-primary mt-4 w-full">
        <Calendar className="h-5 w-5" /> Schedule a Tour
      </button>
      <a href="#contact" className="btn-ghost mt-2 w-full">
        Contact agent
      </a>
      <button
        onClick={() => toggle(id)}
        className={`mt-2 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition ${
          fav ? "bg-rose-50 text-rose-600" : "bg-surface-tint text-ink-soft"
        }`}
      >
        <Heart filled={fav} className={`h-4 w-4 ${fav ? "text-rose-500" : ""}`} />
        {fav ? "Saved to wishlist" : "Save to wishlist"}
      </button>

      {/* Trust signals */}
      <div id="contact" className="mt-5 rounded-xl bg-surface-tint p-4">
        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-brand to-brand-700 text-base font-bold text-white">
            {agent.initials}
          </span>
          <div className="min-w-0">
            <p className="flex items-center gap-1 font-semibold text-ink">
              {agent.name}
              {agent.verified && (
                <Shield className="h-4 w-4 text-brand" aria-label="Verified" />
              )}
            </p>
            <p className="text-xs text-ink-muted">{agent.title}</p>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-4 text-xs text-ink-soft">
          <span className="inline-flex items-center gap-1">
            <Star filled className="h-4 w-4 text-amber-400" />
            <span className="font-semibold text-ink">{agent.rating}</span>
            ({agent.reviews})
          </span>
          <span className="inline-flex items-center gap-1">
            <Check className="h-4 w-4 text-brand" /> {agent.responseTime}
          </span>
        </div>
      </div>
    </>
  );

  return (
    <>
      {/* Desktop sticky rail */}
      <div className="hidden lg:block">
        <div className="sticky top-20 card p-5">{body}</div>
      </div>

      {/* Mobile bottom action bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 p-3 backdrop-blur lg:hidden">
        <div className="container-page flex items-center gap-3 px-0">
          <div className="min-w-0">
            <p className="text-[11px] text-ink-muted">List price</p>
            <p className="truncate text-lg font-bold text-ink">
              {formatPrice(price)}
            </p>
          </div>
          <button
            onClick={() => setTour(true)}
            className="btn-primary ml-auto flex-1"
          >
            <Calendar className="h-5 w-5" /> Schedule a Tour
          </button>
          <button
            onClick={() => toggle(id)}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-surface-tint text-ink-soft"
            aria-label="Save"
          >
            <Heart filled={fav} className={`h-5 w-5 ${fav ? "text-rose-500" : ""}`} />
          </button>
        </div>
      </div>

      {/* Tour confirmation */}
      {tour && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-ink/50 p-4"
          onClick={() => setTour(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl bg-white p-6 text-center shadow-float"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-brand-50 text-brand">
              <Calendar className="h-6 w-6" />
            </span>
            <h3 className="mt-3 text-lg font-bold text-ink">Tour requested</h3>
            <p className="mt-1 text-sm text-ink-muted">
              {agent.name} will reach out shortly to confirm your private
              showing of {property.title}.
            </p>
            <button onClick={() => setTour(false)} className="btn-primary mt-5 w-full">
              Done
            </button>
          </div>
        </div>
      )}
    </>
  );
}
