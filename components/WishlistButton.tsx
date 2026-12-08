"use client";

import { useFavorites } from "@/lib/favorites";
import { Heart } from "./icons";

export default function WishlistButton({
  id,
  className = "",
}: {
  id: string;
  className?: string;
}) {
  const { isFavorite, toggle } = useFavorites();
  const active = isFavorite(id);

  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={active ? "Remove from wishlist" : "Save to wishlist"}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(id);
      }}
      className={`grid h-9 w-9 place-items-center rounded-full bg-white/90 text-ink shadow-soft backdrop-blur transition hover:scale-105 hover:bg-white ${className}`}
    >
      <Heart
        filled={active}
        className={`h-[18px] w-[18px] transition-colors ${
          active ? "text-rose-500" : "text-ink-soft"
        } ${active ? "animate-heart-pop" : ""}`}
      />
    </button>
  );
}
