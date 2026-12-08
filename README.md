# Hearth — Modern Real Estate Platform

A photography-led, mobile-first real estate discovery experience built from a
2026 UI design brief. Trustworthy, aspirational, and visually driven — the
property imagery is the hero; the UI recedes.

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** design system (no UI kit — fully custom tokens)
- **LocalStorage** wishlist persistence (no backend required)
- Self-contained **generated imagery** (no external CDN dependencies)

## Design system

| Token | Value |
| --- | --- |
| Brand (primary) | `#006AFF` |
| Ink (text) | `#1B1F23` |
| Surface tint | `#F5F8FF` |
| Line | `#E7ECF3` |
| Radius | 14–20px on cards |
| Display | Inter, 48–56px / 700 / `-0.02em` |

Bright color is used sparingly — reserved for CTAs and active states. Every text
pairing targets WCAG AA. Touch targets are ≥44px. Loading uses skeleton shapes
that match the final layout.

## What's implemented

**P0**
- Mobile-first responsive layout
- Full-bleed visual property cards with swipe/scroll discovery feed
- Advanced search: location autocomplete, dual-thumb price slider, type
  multi-select, beds/baths — with **preserved filters when changing location**
- Sticky contact / booking panel on detail pages (desktop rail + mobile bottom bar)
- Map view with clustered pins and a **draw-an-area** search tool

**P1**
- **AI summary** block on every listing (highlights, layout, neighborhood)
- Social-feed-style discovery (vertical swipe on mobile, carousel on desktop)
- **Wishlist** with heart + localStorage persistence (synced in the header)
- Skeleton loading states and illustrated, friendly empty states

**P2**
- Sidebar **agent/manager dashboard** (Overview, Properties, Residents,
  Proposals, Reports, Settings) — no empty screens
- Blueprint-style **interactive floor plan** that draws on scroll, with hotspots
  that expand to room photos and specs

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (verified)
```

## Routes

| Route | Screen |
| --- | --- |
| `/` | Home / discovery (hero, intent split, feed) |
| `/search` | Results grid/list/map, sticky filters, draw-area |
| `/property/[id]` | Detail: gallery, AI summary, floor plan, booking |
| `/favorites` | Saved homes (persisted) |
| `/dashboard` | Agent dashboard |

Mock data lives in `lib/data.ts`. Swap it for a real API when ready.
