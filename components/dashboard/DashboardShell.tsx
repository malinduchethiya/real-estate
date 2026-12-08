"use client";

import { useState } from "react";
import Link from "next/link";
import { properties, formatPrice } from "@/lib/data";
import Img from "@/components/Img";
import Sidebar, { DashView } from "./Sidebar";
import {
  Menu,
  Plus,
  Users,
  FileText,
  Search,
  Sparkles,
  Clock,
  Calendar,
  ArrowRight,
  Bed,
  Bath,
  Area,
  MapPin,
  Building,
  Check,
  Star,
} from "@/components/icons";

const titles: Record<DashView, string> = {
  overview: "Overview",
  properties: "Properties",
  residents: "Residents",
  proposals: "Proposals",
  reports: "Reports",
  settings: "Settings",
};

const activity = [
  { id: 1, text: "New inquiry on Sunlit Mid-Century on Maple", time: "12 min ago", icon: Users, tone: "brand" },
  { id: 2, text: "Tour scheduled for Unit 7B, Skyline Penthouse", time: "1 hour ago", icon: Calendar, tone: "ink" },
  { id: 3, text: "Proposal approved: Willow Creek Modern Villa", time: "3 hours ago", icon: Check, tone: "green" },
  { id: 4, text: "Price drop alert sent for Elm Street Smart Condo", time: "Yesterday", icon: Sparkles, tone: "brand" },
  { id: 5, text: "New review from a recent buyer", time: "Yesterday", icon: Star, tone: "amber" },
];

const proposals = [
  { id: "p1", title: "Listing proposal — Willow Creek Modern Villa", status: "Approved", value: "$2.89M", day: "Due today" },
  { id: "p2", title: "Price refresh — Elm Street Smart Condo", status: "Pending", value: "$689K", day: "Due in 2 days" },
  { id: "p3", title: "Open house schedule — Oak-Lined Townhouse", status: "Pending", value: "$1.13M", day: "Due in 3 days" },
  { id: "p4", title: "Renewal — Garden Court Family House", status: "Draft", value: "$1.64M", day: "Draft" },
];

const residents = [
  { id: "r1", name: "The Okafor Family", unit: "42 Maple Street", type: "Tenant", since: "2021", tone: "brand" },
  { id: "r2", name: "J. Rivera", unit: "Unit 7B, The Vantage", type: "Buyer lead", since: "New", tone: "amber" },
  { id: "r3", name: "The Lindqvists", unit: "118 Willow Creek Rd", type: "Owner", since: "2022", tone: "green" },
  { id: "r4", name: "M. Tanaka", unit: "Unit 212, Harbor Cove", type: "Tenant", since: "2023", tone: "brand" },
];

function StatCard({
  label,
  value,
  delta,
  icon: Icon,
}: {
  label: string;
  value: string;
  delta?: string;
  icon: typeof Users;
}) {
  return (
    <div className="card p-5">
      <div className="flex items-center justify-between">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand">
          <Icon className="h-5 w-5" />
        </span>
        {delta && (
          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-600">
            {delta}
          </span>
        )}
      </div>
      <p className="mt-4 text-3xl font-bold tracking-tightest text-ink">{value}</p>
      <p className="text-sm text-ink-muted">{label}</p>
    </div>
  );
}

function QuickAction({ icon: Icon, label }: { icon: typeof Plus; label: string }) {
  return (
    <button className="btn-ghost flex-1 justify-start gap-2.5">
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-50 text-brand">
        <Icon className="h-4 w-4" />
      </span>
      {label}
    </button>
  );
}

export default function DashboardShell() {
  const [view, setView] = useState<DashView>("overview");
  const [drawer, setDrawer] = useState(false);

  return (
    <div className="flex min-h-screen bg-surface-tint">
      <Sidebar
        active={view}
        onSelect={setView}
        open={drawer}
        onClose={() => setDrawer(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-line bg-white/90 px-4 backdrop-blur sm:px-6">
          <button
            onClick={() => setDrawer(true)}
            className="grid h-10 w-10 place-items-center rounded-xl text-ink-soft hover:bg-surface-tint lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <h1 className="text-lg font-bold tracking-tightest text-ink">
            {titles[view]}
          </h1>
          <div className="relative ml-auto hidden sm:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
            <input className="field w-56 py-2 pl-9" placeholder="Search…" />
          </div>
          <button className="btn-primary ml-auto sm:ml-0">
            <Plus className="h-4 w-4" /> New
          </button>
        </header>

        <main className="flex-1 p-4 sm:p-6">
          {view === "overview" && (
            <div className="grid gap-6">
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                <StatCard label="Total properties" value={String(properties.length)} delta="+2 this month" icon={Building} />
                <StatCard label="Pending actions" value="4" delta="2 urgent" icon={Clock} />
                <StatCard label="Open proposals" value="3" icon={FileText} />
                <StatCard label="Monthly views" value="12.4k" delta="+18%" icon={Users} />
              </div>

              <div className="flex flex-wrap gap-3">
                <QuickAction icon={Plus} label="Add Property" />
                <QuickAction icon={Users} label="Invite Member" />
                <QuickAction icon={FileText} label="Create Proposal" />
              </div>

              <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
                {/* Recent listings */}
                <section className="card p-5">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-ink">Recent listings</h2>
                    <button
                      onClick={() => setView("properties")}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline"
                    >
                      View all <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-4 space-y-3">
                    {properties.slice(0, 4).map((p) => (
                      <Link
                        key={p.id}
                        href={`/property/${p.id}`}
                        className="flex items-center gap-3 rounded-xl p-2 transition hover:bg-surface-tint"
                      >
                        <Img src={p.hero} alt={p.title} className="h-14 w-14 shrink-0 rounded-lg" />
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-semibold text-ink">{p.title}</p>
                          <p className="inline-flex items-center gap-1 truncate text-xs text-ink-muted">
                            <MapPin className="h-3.5 w-3.5" /> {p.neighborhood}, {p.city}
                          </p>
                        </div>
                        <p className="shrink-0 font-bold text-ink">{formatPrice(p.price)}</p>
                      </Link>
                    ))}
                  </div>
                </section>

                {/* Activity feed */}
                <section className="card p-5">
                  <h2 className="text-lg font-semibold text-ink">Activity</h2>
                  <ul className="mt-4 space-y-4">
                    {activity.map((a) => (
                      <li key={a.id} className="flex gap-3">
                        <span
                          className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${
                            a.tone === "brand"
                              ? "bg-brand-50 text-brand"
                              : a.tone === "green"
                              ? "bg-emerald-50 text-emerald-600"
                              : a.tone === "amber"
                              ? "bg-amber-50 text-amber-500"
                              : "bg-surface-tint text-ink-soft"
                          }`}
                        >
                          <a.icon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm text-ink">{a.text}</p>
                          <p className="text-xs text-ink-faint">{a.time}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              {/* Onboarding checklist to avoid empty space */}
              <section className="card p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-semibold text-ink">Getting started</h2>
                    <p className="text-sm text-ink-muted">2 of 4 steps complete</p>
                  </div>
                  <span className="text-sm font-semibold text-brand">50%</span>
                </div>
                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-line">
                  <div className="h-full w-1/2 rounded-full bg-brand" />
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="flex items-center gap-3 rounded-xl bg-surface-tint p-3">
                    <Check className="h-5 w-5 text-emerald-500" />
                    <span className="text-sm text-ink">Complete your agent profile</span>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl bg-surface-tint p-3">
                    <Check className="h-5 w-5 text-emerald-500" />
                    <span className="text-sm text-ink">Connect your calendar</span>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl p-3 ring-1 ring-line">
                    <span className="grid h-5 w-5 place-items-center rounded-full border border-line text-ink-faint">3</span>
                    <span className="text-sm text-ink-soft">Add your first listing</span>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl p-3 ring-1 ring-line">
                    <span className="grid h-5 w-5 place-items-center rounded-full border border-line text-ink-faint">4</span>
                    <span className="text-sm text-ink-soft">Invite a team member</span>
                  </div>
                </div>
              </section>
            </div>
          )}

          {view === "properties" && <PropertiesView />}
          {view === "proposals" && <ProposalsView />}
          {view === "reports" && <ReportsView />}
          {view === "residents" && <ResidentsView />}
          {view === "settings" && <SettingsView />}
        </main>
      </div>
    </div>
  );
}

function PropertiesView() {
  return (
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead className="bg-surface-tint text-xs uppercase tracking-wide text-ink-muted">
            <tr>
              <th className="px-4 py-3 font-semibold">Property</th>
              <th className="px-4 py-3 font-semibold">Location</th>
              <th className="px-4 py-3 font-semibold">Price</th>
              <th className="px-4 py-3 font-semibold">Specs</th>
              <th className="px-4 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {properties.map((p, i) => {
              const status = i === 2 ? "Pending review" : p.featured ? "Featured" : "Active";
              const tone =
                status === "Active"
                  ? "bg-emerald-50 text-emerald-600"
                  : status === "Featured"
                  ? "bg-brand-50 text-brand"
                  : "bg-amber-50 text-amber-600";
              return (
                <tr key={p.id} className="hover:bg-surface-tint/60">
                  <td className="px-4 py-3">
                    <Link href={`/property/${p.id}`} className="flex items-center gap-3">
                      <Img src={p.hero} alt={p.title} className="h-11 w-11 rounded-lg" />
                      <span className="font-semibold text-ink">{p.title}</span>
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-ink-soft">
                    {p.neighborhood}, {p.city}
                  </td>
                  <td className="px-4 py-3 font-semibold text-ink">{formatPrice(p.price)}</td>
                  <td className="px-4 py-3 text-ink-muted">
                    <span className="inline-flex items-center gap-1">
                      <Bed className="h-4 w-4" /> {p.beds}
                    </span>{" "}
                    <span className="inline-flex items-center gap-1">
                      <Bath className="h-4 w-4" /> {p.baths}
                    </span>{" "}
                    <span className="inline-flex items-center gap-1">
                      <Area className="h-4 w-4" /> {p.area.toLocaleString()}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${tone}`}>
                      {status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ProposalsView() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {proposals.map((p) => {
        const tone =
          p.status === "Approved"
            ? "bg-emerald-50 text-emerald-600"
            : p.status === "Pending"
            ? "bg-amber-50 text-amber-600"
            : "bg-surface-tint text-ink-muted";
        return (
          <div key={p.id} className="card p-5">
            <div className="flex items-start justify-between gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand">
                <FileText className="h-5 w-5" />
              </span>
              <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${tone}`}>
                {p.status}
              </span>
            </div>
            <h3 className="mt-3 font-semibold text-ink">{p.title}</h3>
            <div className="mt-3 flex items-center justify-between border-t border-line pt-3 text-sm">
              <span className="font-bold text-ink">{p.value}</span>
              <span className="text-ink-muted">{p.day}</span>
            </div>
            <div className="mt-4 flex gap-2">
              <button className="btn-ghost flex-1 py-2 text-sm">Review</button>
              <button className="btn-primary flex-1 py-2 text-sm">Open</button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function ReportsView() {
  const data = [40, 65, 52, 78, 60, 92, 71];
  const max = Math.max(...data);
  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <div className="card p-5">
        <h2 className="text-lg font-semibold text-ink">Weekly listing views</h2>
        <p className="text-sm text-ink-muted">Last 7 days across all active listings</p>
        <div className="mt-6 flex h-52 items-end gap-3">
          {data.map((d, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-2">
              <div
                className="w-full rounded-t-lg bg-gradient-to-t from-brand to-brand-400"
                style={{ height: `${(d / max) * 100}%` }}
              />
              <span className="text-xs text-ink-faint">
                {["M", "T", "W", "T", "F", "S", "S"][i]}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="space-y-4">
        <div className="card p-5">
          <p className="text-sm text-ink-muted">Total inquiries</p>
          <p className="text-3xl font-bold text-ink">318</p>
          <p className="mt-1 text-sm font-semibold text-emerald-600">+24% vs last week</p>
        </div>
        <div className="card p-5">
          <p className="text-sm text-ink-muted">Tour conversion</p>
          <p className="text-3xl font-bold text-ink">12.4%</p>
          <p className="mt-1 text-sm font-semibold text-brand">Above market avg.</p>
        </div>
        <div className="card p-5">
          <p className="text-sm text-ink-muted">Avg. time to offer</p>
          <p className="text-3xl font-bold text-ink">19 days</p>
        </div>
      </div>
    </div>
  );
}

function ResidentsView() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {residents.map((r) => (
        <div key={r.id} className="card p-5">
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-brand to-brand-700 font-bold text-white">
              {r.name.split(" ").slice(-1)[0][0]}
            </span>
            <div>
              <p className="font-semibold text-ink">{r.name}</p>
              <p className="text-xs text-ink-muted">{r.unit}</p>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-sm">
            <span className="rounded-full bg-surface-tint px-2.5 py-1 font-medium text-ink-soft">
              {r.type}
            </span>
            <span className="text-ink-muted">Since {r.since}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function SettingsView() {
  const toggles = ["Email notifications", "SMS alerts for new inquiries", "Weekly performance digest", "Show listings on map"];
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="card p-5">
        <h2 className="text-lg font-semibold text-ink">Profile</h2>
        <div className="mt-4 space-y-3">
          <input className="field" defaultValue="Maya Ellison" aria-label="Name" />
          <input className="field" defaultValue="maya@hearth.realty" aria-label="Email" />
          <input className="field" defaultValue="Senior Listing Agent" aria-label="Title" />
        </div>
        <button className="btn-primary mt-4">Save changes</button>
      </div>
      <div className="card p-5">
        <h2 className="text-lg font-semibold text-ink">Notifications</h2>
        <div className="mt-4 divide-y divide-line">
          {toggles.map((t, i) => (
            <label key={t} className="flex cursor-pointer items-center justify-between py-3">
              <span className="text-sm text-ink-soft">{t}</span>
              <span className="relative inline-flex">
                <input type="checkbox" defaultChecked={i < 2} className="peer sr-only" />
                <span className="h-6 w-11 rounded-full bg-line transition peer-checked:bg-brand" />
                <span className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition peer-checked:translate-x-5" />
              </span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
