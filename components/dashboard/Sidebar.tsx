"use client";

import { Home, Building, Users, FileText, Chart, Settings, Compass, X } from "@/components/icons";

export type DashView =
  | "overview"
  | "properties"
  | "residents"
  | "proposals"
  | "reports"
  | "settings";

const items: { id: DashView; label: string; icon: typeof Home }[] = [
  { id: "overview", label: "Overview", icon: Home },
  { id: "properties", label: "Properties", icon: Building },
  { id: "residents", label: "Residents", icon: Users },
  { id: "proposals", label: "Proposals", icon: FileText },
  { id: "reports", label: "Reports", icon: Chart },
  { id: "settings", label: "Settings", icon: Settings },
];

export default function Sidebar({
  active,
  onSelect,
  open,
  onClose,
}: {
  active: DashView;
  onSelect: (v: DashView) => void;
  open: boolean;
  onClose: () => void;
}) {
  return (
    <>
      {open && (
        <div className="fixed inset-0 z-40 bg-ink/40 lg:hidden" onClick={onClose} />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-60 flex-col border-r border-line bg-white transition-transform duration-300 lg:static lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center gap-2 border-b border-line px-5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand text-white">
            <Compass className="h-5 w-5" />
          </span>
          <span className="text-lg font-bold tracking-tightest text-ink">
            Hearth<span className="text-brand">.</span>
          </span>
          <button
            onClick={onClose}
            className="ml-auto grid h-9 w-9 place-items-center rounded-lg text-ink-muted lg:hidden"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 p-3">
          {items.map((it) => {
            const on = active === it.id;
            return (
              <button
                key={it.id}
                onClick={() => {
                  onSelect(it.id);
                  onClose();
                }}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                  on
                    ? "bg-brand-50 text-brand"
                    : "text-ink-soft hover:bg-surface-tint hover:text-ink"
                }`}
              >
                <it.icon className="h-5 w-5" />
                {it.label}
              </button>
            );
          })}
        </nav>

        <div className="border-t border-line p-3">
          <div className="flex items-center gap-3 rounded-xl bg-surface-tint p-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-brand to-brand-700 text-sm font-bold text-white">
              ME
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-ink">Maya Ellison</p>
              <p className="truncate text-xs text-ink-muted">Senior Agent</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
