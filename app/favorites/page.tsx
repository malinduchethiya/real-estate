"use client";

import Link from "next/link";
import { useFavorites } from "@/lib/favorites";
import { properties } from "@/lib/data";
import PropertyCard from "@/components/PropertyCard";
import EmptyState from "@/components/EmptyState";
import { Heart, ArrowRight } from "@/components/icons";

export default function FavoritesPage() {
  const { favorites } = useFavorites();
  const saved = properties.filter((p) => favorites.includes(p.id));

  return (
    <div className="container-page py-8">
      <div className="flex items-center gap-2">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-rose-50 text-rose-500">
          <Heart filled className="h-5 w-5" />
        </span>
        <h1 className="text-3xl font-bold tracking-tightest text-ink">
          Your wishlist
        </h1>
      </div>
      <p className="mt-1 text-ink-muted">
        {saved.length > 0
          ? `${saved.length} ${saved.length === 1 ? "home" : "homes"} saved. We&apos;ll keep them here, even offline.`
          : "Homes you save will appear here."}
      </p>

      <div className="mt-7">
        {saved.length === 0 ? (
          <EmptyState
            title="No saved homes yet"
            body="Tap the heart on any listing to save it. Your wishlist syncs to this device and stays put."
            showBack={false}
          />
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {saved.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        )}
      </div>

      {saved.length === 0 && (
        <Link
          href="/search"
          className="btn-primary mt-6 inline-flex"
        >
          Browse homes <ArrowRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}
