"use client";

import { useEffect, useRef, useState } from "react";
import Img from "./Img";

interface Room {
  id: string;
  name: string;
  area: string;
  x: number; // % position on plan
  y: number;
  photo: string;
  note: string;
}

const ROOMS: Room[] = [
  { id: "living", name: "Great Room", area: "420 sqft", x: 30, y: 32, photo: "/images/p1.jpg", note: "Double-height ceilings, south-facing glass." },
  { id: "kitchen", name: "Kitchen", area: "240 sqft", x: 70, y: 32, photo: "/images/p2.jpg", note: "Marble island, integrated appliances." },
  { id: "primary", name: "Primary Suite", area: "310 sqft", x: 70, y: 72, photo: "/images/p3.jpg", note: "Walk-in dressing room + spa bath." },
  { id: "bath", name: "Spa Bath", area: "130 sqft", x: 30, y: 72, photo: "/images/p4.jpg", note: "Freestanding tub, rain shower." },
];

export default function FloorPlan({ gallery }: { gallery: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // assign a photo to each room from the gallery
  const rooms = ROOMS.map((r, i) => ({ ...r, photo: gallery[i % gallery.length] }));
  const activeRoom = rooms.find((r) => r.id === active);

  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between border-b border-line p-4">
        <div>
          <p className="label-eyebrow">Interactive</p>
          <h3 className="text-lg font-semibold text-ink">Floor plan</h3>
        </div>
        <span className="text-xs text-ink-muted">Tap a point to explore</span>
      </div>

      <div ref={ref} className="relative bg-surface-warm p-4">
        <svg viewBox="0 0 100 70" className="w-full">
          {/* outer shell */}
          <rect
            x="4"
            y="4"
            width="92"
            height="62"
            rx="2"
            fill="none"
            stroke="#1B1F23"
            strokeWidth="1.4"
            pathLength={1}
            className={`floor-stroke ${drawn ? "drawn" : ""}`}
          />
          {/* interior walls */}
          {[
            "M50 4 V36",
            "M4 36 H50",
            "M50 36 V66",
            "M50 66 H96",
            "M74 4 V36",
            "M74 36 V66",
          ].map((d, i) => (
            <path
              key={i}
              d={d}
              fill="none"
              stroke="#3A4149"
              strokeWidth="1"
              pathLength={1}
              className={`floor-stroke ${drawn ? "drawn" : ""}`}
              style={{ transitionDelay: `${i * 120}ms` }}
            />
          ))}
          {/* door swings */}
          <path d="M50 20 a8 8 0 0 1 8 8" fill="none" stroke="#9AA3AD" strokeWidth="0.6" pathLength={1} className={`floor-stroke ${drawn ? "drawn" : ""}`} />
        </svg>

        {/* hotspots */}
        {rooms.map((r) => (
          <button
            key={r.id}
            onClick={() => setActive(active === r.id ? null : r.id)}
            style={{ left: `${r.x}%`, top: `${r.y}%` }}
            className={`absolute grid h-7 w-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-xs font-bold shadow-float transition ${
              active === r.id
                ? "scale-110 bg-brand text-white ring-2 ring-white"
                : "bg-white text-brand ring-1 ring-brand/30 hover:scale-110"
            }`}
            aria-label={r.name}
          >
            {rooms.indexOf(r) + 1}
          </button>
        ))}
      </div>

      {/* expanded hotspot detail */}
      <div
        className={`grid transition-all duration-300 ${
          activeRoom ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          {activeRoom && (
            <div className="flex gap-3 border-t border-line p-4">
              <Img
                src={activeRoom.photo}
                alt={activeRoom.name}
                className="h-20 w-20 shrink-0 rounded-xl"
              />
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-semibold text-ink">{activeRoom.name}</p>
                  <span className="chip">{activeRoom.area}</span>
                </div>
                <p className="mt-1 text-sm text-ink-muted">{activeRoom.note}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
