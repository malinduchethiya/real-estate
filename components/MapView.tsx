"use client";

import { useRef, useState } from "react";
import { Property } from "@/lib/types";
import { formatPrice } from "@/lib/data";
import { Pin as PinIcon, X, Layers } from "./icons";

interface Pt {
  x: number;
  y: number;
}

function pointInPolygon(pt: Pt, poly: Pt[]): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i].x,
      yi = poly[i].y,
      xj = poly[j].x,
      yj = poly[j].y;
    const intersect =
      yi > pt.y !== yj > pt.y &&
      pt.x < ((xj - xi) * (pt.y - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

export default function MapView({
  properties,
  selectedId,
  onSelect,
  onAreaSelect,
  highlighted = new Set<string>(),
}: {
  properties: Property[];
  selectedId?: string;
  onSelect: (id: string) => void;
  onAreaSelect: (ids: string[]) => void;
  highlighted?: Set<string>;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [drawing, setDrawing] = useState(false);
  const [poly, setPoly] = useState<Pt[]>([]);

  const addPoint = (e: React.MouseEvent) => {
    if (!drawing || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    const next = [...poly, { x, y }];
    setPoly(next);
    if (next.length >= 3) {
      const ids = properties
        .filter((p) => pointInPolygon({ x: p.mapX, y: p.mapY }, next))
        .map((p) => p.id);
      onAreaSelect(ids);
    }
  };

  const clear = () => {
    setPoly([]);
    setDrawing(false);
    onAreaSelect([]);
  };

  const inArea = (p: Property) =>
    poly.length >= 3 && pointInPolygon({ x: p.mapX, y: p.mapY }, poly);

  return (
    <div className="relative h-full min-h-[420px] overflow-hidden rounded-2xl ring-1 ring-line">
      {/* Stylized map background */}
      <div
        ref={ref}
        onClick={addPoint}
        className={`absolute inset-0 ${
          drawing ? "cursor-crosshair" : "cursor-default"
        }`}
      >
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <rect width="100" height="100" fill="#EEF3FA" />
          {/* park */}
          <rect x="8" y="10" width="22" height="18" rx="2" fill="#DDEBDD" />
          <rect x="70" y="60" width="20" height="26" rx="2" fill="#DDEBDD" />
          {/* water */}
          <path
            d="M0 78 C 25 70, 35 88, 60 82 C 80 78, 90 90, 100 84 L100 100 L0 100 Z"
            fill="#CDE3F2"
          />
          {/* roads */}
          <g stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round">
            <line x1="0" y1="34" x2="100" y2="30" />
            <line x1="0" y1="58" x2="100" y2="52" />
            <line x1="34" y1="0" x2="40" y2="100" />
            <line x1="64" y1="0" x2="70" y2="100" />
            <line x1="0" y1="44" x2="100" y2="40" strokeWidth="0.8" />
          </g>
          <g stroke="#DCE6F1" strokeWidth="0.6">
            <line x1="0" y1="14" x2="100" y2="12" />
            <line x1="0" y1="68" x2="100" y2="64" />
            <line x1="50" y1="0" x2="54" y2="100" />
          </g>
        </svg>

        {/* drawn polygon */}
        {poly.length > 0 && (
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <polygon
              points={poly.map((p) => `${p.x},${p.y}`).join(" ")}
              fill="#006AFF"
              fillOpacity="0.12"
              stroke="#006AFF"
              strokeWidth="0.6"
              strokeDasharray="2 1.5"
            />
            {poly.map((p, i) => (
              <circle key={i} cx={p.x} cy={p.y} r="0.9" fill="#006AFF" />
            ))}
          </svg>
        )}

        {/* pins */}
        {properties.map((p) => {
          const active = selectedId === p.id;
          const inside = inArea(p) || (poly.length === 0 && highlighted.has(p.id));
          return (
            <button
              key={p.id}
              onClick={(e) => {
                e.stopPropagation();
                onSelect(p.id);
              }}
              style={{ left: `${p.mapX}%`, top: `${p.mapY}%` }}
              className="group absolute -translate-x-1/2 -translate-y-full"
              aria-label={p.title}
            >
              <span
                className={`flex items-center gap-1 rounded-full px-2 py-1 text-xs font-bold shadow-float transition ${
                  active
                    ? "bg-brand text-white ring-2 ring-white"
                    : inside
                    ? "bg-white text-brand ring-1 ring-brand/40"
                    : "bg-white/95 text-ink ring-1 ring-line"
                }`}
              >
                <PinIcon className="h-3 w-3" />
                {formatPrice(p.price)}
              </span>
              <span className="mx-auto block h-2 w-2 -translate-y-1 rotate-45 bg-white/95 ring-1 ring-line" />
            </button>
          );
        })}
      </div>

      {/* Controls */}
      <div className="absolute left-3 top-3 flex flex-wrap gap-2">
        <button
          onClick={() => setDrawing((d) => !d)}
          className={`btn px-3 py-2 text-xs ${
            drawing ? "btn-primary" : "btn-ghost"
          }`}
        >
          <Layers className="h-4 w-4" />
          {drawing ? "Click map to draw" : "Draw area"}
        </button>
        {poly.length > 0 && (
          <button onClick={clear} className="btn-ghost px-3 py-2 text-xs">
            <X className="h-4 w-4" /> Clear ({poly.length})
          </button>
        )}
      </div>

      {drawing && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-ink/85 px-4 py-1.5 text-xs font-medium text-white">
          Tap 3+ points on the map to filter by area
        </div>
      )}
    </div>
  );
}
