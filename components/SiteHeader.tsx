"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useFavorites } from "@/lib/favorites";
import { Heart, Menu, X, Compass } from "./icons";

const links = [
  { href: "/search", label: "Buy" },
  { href: "/search?intent=sell", label: "Sell" },
  { href: "/favorites", label: "Saved" },
  { href: "/dashboard", label: "Dashboard" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const { count } = useFavorites();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => {
    const base = href.split("?")[0];
    return pathname === base;
  };

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-white/85 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand text-white shadow-soft">
            <Compass className="h-5 w-5" />
          </span>
          <span className="text-lg font-bold tracking-tightest text-ink">
            Hearth<span className="text-brand">.</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition ${
                isActive(l.href)
                  ? "text-brand"
                  : "text-ink-soft hover:text-ink"
              }`}
            >
              {l.label}
              {isActive(l.href) && (
                <span className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-brand" />
              )}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/favorites"
            className="relative grid h-10 w-10 place-items-center rounded-xl text-ink-soft transition hover:bg-surface-tint"
            aria-label="Saved homes"
          >
            <Heart className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-brand px-1 text-[11px] font-bold text-white">
                {count}
              </span>
            )}
          </Link>
          <Link href="/search" className="btn-primary hidden sm:inline-flex">
            Browse homes
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-xl text-ink-soft hover:bg-surface-tint md:hidden"
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-line/80 bg-white md:hidden">
          <nav className="container-page flex flex-col py-2">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-3 py-3 text-sm font-medium ${
                  isActive(l.href) ? "bg-surface-tint text-brand" : "text-ink-soft"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/search"
              onClick={() => setOpen(false)}
              className="btn-primary mt-2"
            >
              Browse homes
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
