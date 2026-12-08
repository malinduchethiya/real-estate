import Link from "next/link";
import { Property } from "@/lib/types";
import { formatPrice } from "@/lib/data";
import Img from "./Img";
import WishlistButton from "./WishlistButton";
import { Bed, Bath, Area, ArrowRight } from "./icons";

function FeedCard({ property, index }: { property: Property; index: number }) {
  const { id, title, neighborhood, city, price, beds, baths, area, type, hero, listedDaysAgo } =
    property;
  return (
    <Link
      href={`/property/${id}`}
      className="group relative flex h-[78vh] w-full shrink-0 snap-start flex-col justify-end overflow-hidden rounded-3xl ring-1 ring-line/60 md:h-[72vh] md:w-[360px]"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <Img
        src={hero}
        alt={title}
        priority={index < 2}
        className="absolute inset-0 h-full w-full"
        imgClassName="transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent" />
      <div className="absolute left-4 top-4 flex gap-2">
        <span className="rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-ink shadow-soft">
          {type}
        </span>
        {listedDaysAgo <= 3 && (
          <span className="rounded-full bg-brand px-2.5 py-1 text-xs font-semibold text-white shadow-soft">
            Just listed
          </span>
        )}
      </div>
      <div className="absolute right-4 top-4">
        <WishlistButton id={id} />
      </div>
      <div className="relative z-10 p-5 text-white">
        <p className="inline-flex items-center gap-1 text-sm text-white/85">
          {neighborhood}, {city}
        </p>
        <h3 className="mt-1 text-2xl font-bold leading-tight tracking-tight">
          {title}
        </h3>
        <div className="mt-3 flex items-center gap-4 text-sm text-white/90">
          <span className="inline-flex items-center gap-1.5">
            <Bed className="h-4 w-4" /> {beds}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Bath className="h-4 w-4" /> {baths}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Area className="h-4 w-4" /> {area.toLocaleString()}
          </span>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <p className="text-2xl font-bold">{formatPrice(price)}</p>
          <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold ring-1 ring-white/25 backdrop-blur transition group-hover:bg-white group-hover:text-ink">
            View <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function DiscoveryFeed({ properties }: { properties: Property[] }) {
  return (
    <section className="container-page pt-16">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="label-eyebrow">Personalized for you</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tightest text-ink sm:text-4xl">
            Your discovery feed
          </h2>
          <p className="mt-2 max-w-md text-ink-muted">
            A scroll of hand-picked homes. Swipe through — save the ones that
            stop you mid-scroll.
          </p>
        </div>
        <Link
          href="/search"
          className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-brand hover:underline sm:inline-flex"
        >
          See all <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-6 flex snap-y-mandatory flex-col gap-4 overflow-y-auto pb-2 no-scrollbar md:flex-row md:snap-x md:overflow-x-auto md:pb-4"
        style={{ maxHeight: "calc(78vh + 1rem)" }}
      >
        {properties.map((p, i) => (
          <FeedCard key={p.id} property={p} index={i} />
        ))}
      </div>
      <p className="mt-3 text-center text-xs text-ink-faint md:hidden">
        Swipe up to see more ↕
      </p>
    </section>
  );
}
