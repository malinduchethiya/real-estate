"use client";

import { useState } from "react";
import Img from "./Img";
import HeroSearch from "./HeroSearch";
import { MapPin, Compass, Pin } from "./icons";

export default function Hero() {
  const [intent, setIntent] = useState<"buy" | "sell">("buy");
  const [geo, setGeo] = useState<"near" | "pinned">("near");

  return (
    <section className="relative isolate overflow-hidden">
      {/* Background */}
      <Img
        src="/images/hero.jpg"
        alt="A modern luxury home at dusk with a glowing infinity pool"
        priority
        className="absolute inset-0 -z-10 h-full w-full"
        imgClassName="scale-105"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/70 via-ink/45 to-ink/75" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-surface-tint/40 to-transparent" />

      <div className="container-page relative flex min-h-[88vh] flex-col justify-center py-20">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-white ring-1 ring-white/25 backdrop-blur">
            <SparklesInline /> AI-curated · Live inventory
          </span>
          <h1 className="mt-5 text-balance text-5xl font-bold leading-[1.02] tracking-tightest text-white sm:text-6xl">
            Find a home you&apos;ll <em className="font-serif font-normal italic">love.</em>
          </h1>
          <p className="mt-4 max-w-xl text-lg text-white/85">
            Photography-led discovery that learns what you want. Swipe through
            curated homes, save favorites, and tour in a tap.
          </p>
        </div>

        {/* Intent segmentation */}
        <div className="mt-8 inline-flex w-fit rounded-full bg-white/15 p-1 ring-1 ring-white/25 backdrop-blur">
          {([
            { id: "buy", label: "Buying a home?" },
            { id: "sell", label: "Thinking of selling?" },
          ] as const).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setIntent(opt.id)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                intent === opt.id
                  ? "bg-white text-ink shadow-soft"
                  : "text-white/80 hover:text-white"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="mt-4">
          <HeroSearch intent={intent} />
        </div>

        {/* GPS / location-aware toggle */}
        <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-white/90">
          <span className="inline-flex items-center gap-1.5">
            <Compass className="h-4 w-4" /> Discovery mode:
          </span>
          <div className="inline-flex rounded-full bg-white/15 p-1 ring-1 ring-white/25 backdrop-blur">
            <button
              type="button"
              onClick={() => setGeo("near")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                geo === "near" ? "bg-white text-ink" : "text-white/85"
              }`}
            >
              <Compass className="h-3.5 w-3.5" /> Near me
            </button>
            <button
              type="button"
              onClick={() => setGeo("pinned")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                geo === "pinned" ? "bg-white text-ink" : "text-white/85"
              }`}
            >
              <Pin className="h-3.5 w-3.5" /> Pin: San Francisco
            </button>
          </div>
          <span className="inline-flex items-center gap-1.5 text-white/70">
            <MapPin className="h-3.5 w-3.5" />
            {geo === "near"
              ? "Using your live location"
              : "Showing your preferred area"}
          </span>
        </div>
      </div>
    </section>
  );
}

function SparklesInline() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-brand">
      <path
        d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3Z"
        fill="currentColor"
      />
      <path
        d="M19 14l.8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14Z"
        fill="currentColor"
      />
    </svg>
  );
}
