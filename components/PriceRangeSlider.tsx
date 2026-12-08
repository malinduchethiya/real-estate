"use client";

import { useCallback } from "react";

interface Props {
  min: number;
  max: number;
  step?: number;
  value: [number, number];
  onChange: (v: [number, number]) => void;
  format?: (n: number) => string;
}

export default function PriceRangeSlider({
  min,
  max,
  step = 50000,
  value,
  onChange,
  format = (n) => `$${Math.round(n / 1000)}k`,
}: Props) {
  const [low, high] = value;
  const pct = (n: number) => ((n - min) / (max - min)) * 100;

  const setLow = useCallback(
    (n: number) => onChange([Math.min(n, high - step), high]),
    [high, step, onChange]
  );
  const setHigh = useCallback(
    (n: number) => onChange([low, Math.max(n, low + step)]),
    [low, step, onChange]
  );

  return (
    <div className="w-full px-1">
      <div className="mb-4 flex items-center justify-between text-sm">
        <span className="rounded-lg bg-surface-tint px-2.5 py-1 font-semibold text-ink">
          {format(low)}
        </span>
        <span className="text-ink-faint">to</span>
        <span className="rounded-lg bg-surface-tint px-2.5 py-1 font-semibold text-ink">
          {format(high)}
        </span>
      </div>

      <div className="relative h-6">
        {/* track */}
        <div className="absolute top-1/2 h-1.5 w-full -translate-y-1/2 rounded-full bg-line" />
        {/* filled */}
        <div
          className="absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-brand"
          style={{ left: `${pct(low)}%`, right: `${100 - pct(high)}%` }}
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={low}
          onChange={(e) => setLow(Number(e.target.value))}
          className="range-thumb absolute top-1/2 -translate-y-1/2"
          aria-label="Minimum price"
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={high}
          onChange={(e) => setHigh(Number(e.target.value))}
          className="range-thumb absolute top-1/2 -translate-y-1/2"
          aria-label="Maximum price"
        />
      </div>
    </div>
  );
}
