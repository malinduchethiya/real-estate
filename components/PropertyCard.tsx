"use client";

import Link from "next/link";
import { Property } from "@/lib/types";
import { formatPrice } from "@/lib/data";
import Img from "./Img";
import WishlistButton from "./WishlistButton";
import { Bed, Bath, Area, MapPin, Building } from "./icons";

function Spec({
  icon: Icon,
  value,
  label,
}: {
  icon: typeof Bed;
  value: string | number;
  label: string;
}) {
  return (
    <span className="inline-flex items-center gap-1.5 text-sm text-ink-soft">
      <Icon className="h-[18px] w-[18px] text-ink-faint" />
      <span className="font-semibold text-ink">{value}</span>
      <span className="hidden text-ink-muted sm:inline">{label}</span>
    </span>
  );
}

export default function PropertyCard({
  property,
  variant = "grid",
}: {
  property: Property;
  variant?: "grid" | "list";
}) {
  const { price, beds, baths, area, type, title, neighborhood, city, state, hero, id, tags, listedDaysAgo } =
    property;

  if (variant === "list") {
    return (
      <Link
        href={`/property/${id}`}
        className="group card flex flex-col gap-4 p-3 transition hover:shadow-float hover:-translate-y-0.5 sm:flex-row sm:items-stretch"
      >
        <div className="relative h-44 shrink-0 overflow-hidden rounded-xl sm:h-auto sm:w-64">
          <Img src={hero} alt={title} className="h-full w-full transition-transform duration-500 group-hover:scale-[1.04]" />
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-ink shadow-soft">
            {type}
          </span>
        </div>
        <div className="flex flex-1 flex-col justify-between gap-3 p-1">
          <div>
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-lg font-semibold text-ink">{title}</h3>
                <p className="mt-0.5 inline-flex items-center gap-1 text-sm text-ink-muted">
                  <MapPin className="h-4 w-4" /> {neighborhood}, {city}, {state}
                </p>
              </div>
              <WishlistButton id={id} />
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {tags.slice(0, 3).map((t) => (
                <span key={t} className="chip">{t}</span>
              ))}
            </div>
          </div>
          <div className="flex items-end justify-between">
            <div className="flex flex-wrap items-center gap-4">
              <Spec icon={Bed} value={beds} label="beds" />
              <Spec icon={Bath} value={baths} label="baths" />
              <Spec icon={Area} value={`${area.toLocaleString()}`} label="sqft" />
            </div>
            <p className="text-xl font-bold text-ink">{formatPrice(price)}</p>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/property/${id}`}
      className="group card flex flex-col transition duration-300 hover:-translate-y-1 hover:shadow-float"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Img
          src={hero}
          alt={title}
          className="h-full w-full transition-transform duration-500 group-hover:scale-[1.06]"
        />
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-ink shadow-soft backdrop-blur">
            <Building className="h-3.5 w-3.5 text-brand" /> {type}
          </span>
          <WishlistButton id={id} />
        </div>
        <span className="absolute bottom-3 left-3 rounded-full bg-ink/75 px-2.5 py-1 text-xs font-medium text-white backdrop-blur">
          {listedDaysAgo === 0 ? "New today" : `${listedDaysAgo}d ago`}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate text-lg font-semibold text-ink">{title}</h3>
            <p className="mt-0.5 inline-flex items-center gap-1 text-sm text-ink-muted">
              <MapPin className="h-4 w-4 shrink-0" /> {neighborhood}, {city}
            </p>
          </div>
          <p className="shrink-0 text-xl font-bold text-ink">{formatPrice(price)}</p>
        </div>
        <div className="mt-auto flex items-center gap-4 border-t border-line/80 pt-3">
          <Spec icon={Bed} value={beds} label="bd" />
          <Spec icon={Bath} value={baths} label="ba" />
          <Spec icon={Area} value={`${area.toLocaleString()}`} label="sqft" />
        </div>
      </div>
    </Link>
  );
}
