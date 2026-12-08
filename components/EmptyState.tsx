import Link from "next/link";
import { Search, ArrowRight } from "./icons";

export default function EmptyState({
  title = "No homes match those filters",
  body = "Try widening your price range or removing a filter. New listings appear daily.",
  onRetry,
  showBack = true,
}: {
  title?: string;
  body?: string;
  onRetry?: () => void;
  showBack?: boolean;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-line bg-white px-6 py-16 text-center">
      <div className="relative grid h-20 w-20 place-items-center rounded-2xl bg-brand-50 text-brand">
        <Search className="h-9 w-9" />
        <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-brand" />
      </div>
      <h3 className="mt-5 text-xl font-bold text-ink">{title}</h3>
      <p className="mt-2 max-w-sm text-sm text-ink-muted">{body}</p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        {onRetry && (
          <button onClick={onRetry} className="btn-primary">
            Try again
          </button>
        )}
        {showBack && (
          <Link href="/search" className="btn-ghost">
            Reset filters <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </div>
    </div>
  );
}
