import Link from "next/link";
import Hero from "@/components/Hero";
import DiscoveryFeed from "@/components/DiscoveryFeed";
import PropertyCard from "@/components/PropertyCard";
import { properties, featured } from "@/lib/data";
import { Sparkles, Shield, Compass, Clock, ArrowRight, Building } from "@/components/icons";
import { PropertyType } from "@/lib/types";

const categories: { type: PropertyType; label: string }[] = [
  { type: "House", label: "Houses" },
  { type: "Condo", label: "Condos" },
  { type: "Penthouse", label: "Penthouses" },
  { type: "Villa", label: "Villas" },
  { type: "Townhouse", label: "Townhouses" },
];

const values = [
  {
    icon: Compass,
    title: "Visual-first discovery",
    body: "Photography leads, the UI recedes. Swipe through full-bleed homes instead of scanning a text grid.",
  },
  {
    icon: Sparkles,
    title: "AI that earns trust",
    body: "Instant property summaries, a 24/7 concierge, and a feed that learns your taste — not a gimmick.",
  },
  {
    icon: Shield,
    title: "Verified, every step",
    body: "Verified agents, real response times, and honest empty states. No dark patterns, ever.",
  },
  {
    icon: Clock,
    title: "Built for the phone",
    body: "Mobile-first and frictionless. Your filters, your favorites, and your tour — all in your pocket.",
  },
];

export default function HomePage() {
  const feed = [...featured, ...properties.filter((p) => !p.featured)].slice(0, 8);
  const grid = properties.slice(0, 6);

  return (
    <>
      <Hero />

      {/* Quick category filters */}
      <section className="container-page -mt-6 relative z-10">
        <div className="flex flex-wrap items-center gap-2 rounded-2xl bg-white p-2 shadow-float ring-1 ring-line/70">
          <span className="px-3 text-sm font-semibold text-ink-muted">Popular:</span>
          {categories.map((c) => (
            <Link
              key={c.type}
              href={`/search?types=${c.type}`}
              className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium text-ink-soft transition hover:bg-surface-tint hover:text-ink"
            >
              <Building className="h-4 w-4 text-brand" />
              {c.label}
            </Link>
          ))}
        </div>
      </section>

      {/* Featured grid */}
      <section className="container-page pt-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="label-eyebrow">Hand-picked</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tightest text-ink sm:text-4xl">
              Homes worth a look
            </h2>
          </div>
          <Link
            href="/search"
            className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-brand hover:underline sm:inline-flex"
          >
            Browse all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {grid.map((p) => (
            <PropertyCard key={p.id} property={p} />
          ))}
        </div>
      </section>

      {/* Discovery feed */}
      <DiscoveryFeed properties={feed} />

      {/* AI concierge band */}
      <section className="container-page pt-16">
        <div className="relative overflow-hidden rounded-3xl bg-ink px-6 py-12 text-white sm:px-12 sm:py-16">
          <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-brand/30 blur-3xl" />
          <div className="absolute -bottom-12 -left-8 h-48 w-48 rounded-full bg-brand/20 blur-3xl" />
          <div className="relative max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-white ring-1 ring-white/20">
              <Sparkles className="h-4 w-4 text-brand" /> AI concierge
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tightest sm:text-4xl">
              Ask anything. Get a shortlist.
            </h2>
            <p className="mt-3 text-white/80">
              “Show me 3-bed homes under $1.5M with a home office near good
              schools.” Our concierge reads every listing and returns a
              curated set — no form, no wait.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/search?q=home%20office" className="btn-primary">
                Try a search <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/dashboard"
                className="btn bg-white/10 text-white ring-1 ring-white/25 hover:bg-white/20"
              >
                For agents
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="container-page py-16">
        <p className="label-eyebrow">Why Hearth</p>
        <h2 className="mt-2 text-3xl font-bold tracking-tightest text-ink sm:text-4xl">
          Designed the way people actually buy
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <div key={v.title} className="card p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand">
                <v.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-ink">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {v.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
