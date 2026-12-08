import { Suspense } from "react";
import SearchClient from "./SearchClient";

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="container-page py-20 text-center text-ink-muted">Loading search…</div>}>
      <SearchClient />
    </Suspense>
  );
}
