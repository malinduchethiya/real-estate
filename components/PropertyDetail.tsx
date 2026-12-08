"use client";

import Link from "next/link";
import { Property } from "@/lib/types";
import { formatPrice } from "@/lib/data";
import Gallery from "./Gallery";
import AISummary from "./AISummary";
import FloorPlan from "./FloorPlan";
import StickyContactPanel from "./StickyContactPanel";
import PropertyCard from "./PropertyCard";
import Img from "./Img";
import { Bed, Bath, Area, MapPin, Building, Calendar, Compass, Layers, ArrowRight } from "./icons";

function Spec({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Bed;
  label: string;
  value: string | number;
}) {
  return (
    <div className="flex items-center gap-2.5 rounded-xl bg-surface-tint px-3.5 py-2.5">
      <Icon className="h-5 w-5 text-brand" />
      <div className="leading-tight">
        <p className="text-sm font-bold text-ink">{value}</p>
        <p className="text-xs text-ink-muted">{label}</p>
      </div>
    </div>
  );
}

export default function PropertyDetail({
  property,
  related,
}: {
  property: Property;
  related: Property[];
}) {
  const { title, type, neighborhood, city, state, address, beds, baths, area, lot, yearBuilt, parking, tags, description, agent, gallery, price } =
    property;

  return (
    <div className="pb-24 lg:pb-10">
      {/* Breadcrumb */}
      <div className="container-page pt-5">
        <nav className="flex items-center gap-1.5 text-sm text-ink-muted">
          <Link href="/" className="hover:text-ink">Home</Link>
          <span>/</span>
          <Link href="/search" className="hover:text-ink">Search</Link>
          <span>/</span>
          <span className="truncate text-ink-soft">{title}</span>
        </nav>
      </div>

      <div className="container-page mt-4">
        <Gallery images={gallery} title={title} />

        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_360px]">
          {/* Main */}
          <div className="min-w-0">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <span className="chip mb-2">
                  <Building className="h-3.5 w-3.5 text-brand" /> {type}
                </span>
                <h1 className="text-balance text-3xl font-bold tracking-tightest text-ink sm:text-4xl">
                  {title}
                </h1>
                <p className="mt-1.5 inline-flex items-center gap-1.5 text-ink-muted">
                  <MapPin className="h-4 w-4" /> {address}, {neighborhood}, {city}, {state}
                </p>
              </div>
              <p className="text-3xl font-bold text-ink">{formatPrice(price)}</p>
            </div>

            {/* Spec strip */}
            <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
              <Spec icon={Bed} label="Bedrooms" value={beds} />
              <Spec icon={Bath} label="Bathrooms" value={baths} />
              <Spec icon={Area} label="Built area" value={`${area.toLocaleString()} sqft`} />
              {lot && <Spec icon={Layers} label="Lot size" value={`${lot.toLocaleString()} sqft`} />}
              <Spec icon={Calendar} label="Built" value={yearBuilt} />
              <Spec icon={Compass} label="Parking" value={parking} />
            </div>

            {/* Tags */}
            <div className="mt-5 flex flex-wrap gap-2">
              {tags.map((t) => (
                <span key={t} className="chip">{t}</span>
              ))}
            </div>

            {/* AI summary */}
            <div className="mt-7">
              <AISummary property={property} />
            </div>

            {/* Description */}
            <section className="mt-8">
              <h2 className="text-xl font-bold text-ink">About this home</h2>
              <p className="mt-3 leading-relaxed text-ink-soft">{description}</p>
            </section>

            {/* Floor plan */}
            <div className="mt-8">
              <FloorPlan gallery={gallery} />
            </div>

            {/* Neighborhood */}
            <section className="mt-8 rounded-2xl bg-surface-warm p-5 ring-1 ring-line">
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-brand" />
                <h2 className="text-xl font-bold text-ink">The neighborhood</h2>
              </div>
              <p className="mt-2 text-ink-soft">{property.aiSummary.neighborhood}</p>
              <div className="mt-4 overflow-hidden rounded-xl">
                <Img src="/images/neighborhood.jpg" alt="Neighborhood" className="h-44 w-full" />
              </div>
            </section>

            {/* Agent trust block (anchor target for contact) */}
            <section className="mt-8 card p-5 lg:hidden">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-brand to-brand-700 font-bold text-white">
                  {agent.initials}
                </span>
                <div>
                  <p className="font-semibold text-ink">{agent.name}</p>
                  <p className="text-xs text-ink-muted">{agent.title}</p>
                </div>
              </div>
              <p className="mt-3 text-sm text-ink-soft">{agent.responseTime}</p>
            </section>
          </div>

          {/* Sticky contact rail (desktop) */}
          <StickyContactPanel property={property} />
        </div>

        {/* Similar homes */}
        {related.length > 0 && (
          <section className="mt-14">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="label-eyebrow">More like this</p>
                <h2 className="mt-2 text-2xl font-bold tracking-tightest text-ink">
                  Similar {type.toLowerCase()}s
                </h2>
              </div>
              <Link href="/search" className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline">
                See all <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
