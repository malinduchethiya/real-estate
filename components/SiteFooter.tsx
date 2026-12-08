import Link from "next/link";
import { Compass } from "./icons";

export default function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-line/80 bg-white">
      <div className="container-page grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-1">
          <Link href="/" className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand text-white">
              <Compass className="h-5 w-5" />
            </span>
            <span className="text-lg font-bold tracking-tightest text-ink">
              Hearth<span className="text-brand">.</span>
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm text-ink-muted">
            Photography-led discovery for people who want a home, not a
            spreadsheet. Trustworthy, visual, and built mobile-first.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-ink">Explore</h4>
          <ul className="mt-4 space-y-2 text-sm text-ink-muted">
            <li><Link href="/search" className="hover:text-ink">Buy</Link></li>
            <li><Link href="/search?intent=sell" className="hover:text-ink">Sell</Link></li>
            <li><Link href="/favorites" className="hover:text-ink">Saved homes</Link></li>
            <li><Link href="/dashboard" className="hover:text-ink">Agent dashboard</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-ink">Company</h4>
          <ul className="mt-4 space-y-2 text-sm text-ink-muted">
            <li><span className="hover:text-ink">About</span></li>
            <li><span className="hover:text-ink">Careers</span></li>
            <li><span className="hover:text-ink">Press</span></li>
            <li><span className="hover:text-ink">Contact</span></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-ink">Stay in the loop</h4>
          <p className="mt-4 text-sm text-ink-muted">
            New matching homes, the moment they list.
          </p>
          <form
            className="mt-3 flex gap-2"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="you@email.com"
              className="field"
              aria-label="Email address"
            />
            <button type="submit" className="btn-primary whitespace-nowrap">
              Notify me
            </button>
          </form>
        </div>
      </div>
      <div className="border-t border-line/80">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-ink-faint sm:flex-row">
          <p>© {new Date().getFullYear()} Hearth Realty. A design concept.</p>
          <p>WCAG AA · Mobile-first · Built with Next.js</p>
        </div>
      </div>
    </footer>
  );
}
