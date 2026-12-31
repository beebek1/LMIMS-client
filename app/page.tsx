

"use client";

import { useState } from "react";
import {
  FiActivity,
  FiDroplet,
  FiSearch,
  FiWifi,
  FiZap,
} from "react-icons/fi";
import Header from "./_components/layout/header";
import Footer from "./_components/layout/footer";

const LOCATIONS = [
  "Kathmandu",
  "Lalitpur",
  "Bhaktapur",
  "Kirtipur",
  "Budhanilkantha",
  "Tokha",
  "Chandragiri",
  "Gokarneshwor",
];

type Group = "Down" | "Checking" | "Up";
type ServiceType = "Internet" | "Water" | "Telecom" | "Electricity";

const GROUPS: Group[] = ["Down", "Checking", "Up"];
const STATUS: Record<Group, { label: string; detail: string; style: string; dot: string }> = {
  Down: {
    label: "Reported down",
    detail: "Needs attention",
    style: "bg-[#f8e9df] text-[#803d1e]",
    dot: "bg-[#c86b3d]",
  },
  Checking: {
    label: "Checking",
    detail: "Being verified",
    style: "bg-[#f5efd9] text-[#725b18]",
    dot: "bg-[#b38a27]",
  },
  Up: {
    label: "Working",
    detail: "No issue reported",
    style: "bg-[#e3eeea] text-[#315e50]",
    dot: "bg-[#4b806c]",
  },
};

const SERVICE_ICON = {
  Internet: FiWifi,
  Water: FiDroplet,
  Telecom: FiActivity,
  Electricity: FiZap,
};

const SERVICES: { name: string; type: ServiceType; group: Group; reports: number }[] = [
  { name: "WorldLink", type: "Internet", group: "Down", reports: 34 },
  { name: "KUKL Water", type: "Water", group: "Down", reports: 12 },
  { name: "Nepal Telecom", type: "Telecom", group: "Checking", reports: 34 },
  { name: "Nepal Electricity Authority", type: "Electricity", group: "Up", reports: 6 },
  { name: "Ncell", type: "Telecom", group: "Up", reports: 4 },
  { name: "Vianet", type: "Internet", group: "Up", reports: 2 },
];

const MAX_REPORTS = Math.max(...SERVICES.map(({ reports }) => reports));

export default function DashboardPage() {
  const [location, setLocation] = useState("Kathmandu");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Group | null>(null);

  const visible = SERVICES.filter(
    (service) =>
      service.name.toLowerCase().includes(query.trim().toLowerCase()) &&
      (!filter || service.group === filter),
  );
  const hasFilters = query.length > 0 || filter !== null;

  function clearFilters() {
    setQuery("");
    setFilter(null);
  }

  return (
    <div className="min-h-screen bg-[#f3f1eb] text-[#192a29]">
      <Header />
      <main className="mx-auto max-w-6xl px-5 pb-16 pt-8 sm:px-8 sm:pt-12">
        <section
          aria-labelledby="dashboard-title"
          className="dashboard-enter relative isolate overflow-hidden rounded-[28px] bg-[#173e3c] px-6 py-8 text-[#fbf8ef] shadow-[0_20px_60px_-32px_#173e3c80] sm:px-10 sm:py-11 lg:px-12"
        >
          <div aria-hidden className="hero-grid absolute inset-0 -z-10 opacity-25" />
          <div aria-hidden className="absolute -right-20 -top-32 -z-10 h-96 w-96 rounded-full border border-white/15" />
          <div aria-hidden className="absolute -right-5 -top-16 -z-10 h-64 w-64 rounded-full border border-white/15" />

          <div className="grid items-end gap-10 lg:grid-cols-[1fr_auto]">
            <div className="max-w-2xl">
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#d3e2d7]">
                <span className="h-2 w-2 rounded-full bg-[#e7b45b]" />
                Community service watch
              </p>
              <h1
                id="dashboard-title"
                className="max-w-xl text-[2.65rem] font-semibold leading-[1.04] tracking-[-0.045em] sm:text-6xl"
              >
                Know what&apos;s down.
                <br />
                <span className="font-normal italic text-[#d5b772]">Stay one step ahead.</span>
              </h1>
              <p className="mt-5 max-w-lg text-sm leading-6 text-[#d4dfd8] sm:text-base">
                Local reports on power, water, and internet disruptions across Nepal.
                Start with your neighborhood.
              </p>
            </div>

            <label className="dashboard-enter dashboard-enter-delay-1 block w-full rounded-2xl border border-white/15 bg-[#ffffff0d] p-4 backdrop-blur-sm sm:min-w-64 lg:w-64">
              <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-[#c5d5cd]">
                Your area
              </span>
              <select
                className="w-full cursor-pointer appearance-none bg-transparent py-1 text-lg font-semibold text-white outline-none focus-visible:outline-[#d5b772]"
                value={location}
                onChange={(event) => setLocation(event.target.value)}
              >
                {LOCATIONS.map((area) => (
                  <option className="bg-white text-[#192a29]" key={area}>
                    {area}
                  </option>
                ))}
              </select>
              <span className="mt-2 block text-xs text-[#c5d5cd]">
                Nepal · community reports
              </span>
            </label>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-5 text-xs text-[#c5d5cd]">
            <span className="inline-flex items-center gap-2">
              <FiActivity aria-hidden />
              {SERVICES.length} services tracked
            </span>
            <span>{SERVICES.reduce((total, service) => total + service.reports, 0)} reports in this overview</span>
          </div>
        </section>

        <section aria-label="Filter by service status" className="my-8 grid gap-3 sm:grid-cols-3">
          {GROUPS.map((group, index) => {
            const count = SERVICES.filter((service) => service.group === group).length;
            const selected = filter === group;
            const status = STATUS[group];

            return (
              <button
                key={group}
                type="button"
                aria-pressed={selected}
                onClick={() => setFilter(selected ? null : group)}
                className={`dashboard-enter ${
                  index === 0
                    ? "dashboard-enter-delay-1"
                    : index === 1
                      ? "dashboard-enter-delay-2"
                      : "dashboard-enter-delay-3"
                } group cursor-pointer rounded-2xl border p-5 text-left transition duration-200 hover:-translate-y-1 hover:shadow-[0_14px_28px_-20px_#173e3c80] active:translate-y-0 active:scale-[0.99] focus-visible:outline-[#173e3c] ${
                  selected
                    ? "border-[#173e3c] bg-[#e5ebe3] shadow-[inset_0_0_0_1px_#173e3c]"
                    : "border-[#e2ded4] bg-[#fbfaf6] hover:border-[#9aab9e]"
                }`}
              >
                <span className="flex items-start justify-between gap-3">
                  <span className="text-sm font-medium text-[#59635c]">{status.label}</span>
                  <span className={`mt-1 h-2.5 w-2.5 rounded-full ${status.dot}`} />
                </span>
                <span className="mt-4 flex items-end justify-between">
                  <strong className="text-4xl font-semibold leading-none tracking-tight">{count}</strong>
                  <span className="text-xs text-[#777a71]">{status.detail}</span>
                </span>
              </button>
            );
          })}
        </section>

        <section
          id="services"
          aria-labelledby="services-title"
          className="dashboard-enter dashboard-enter-delay-2 overflow-hidden rounded-[24px] border border-[#e2ded4] bg-[#fbfaf6] shadow-[0_10px_36px_-28px_#173e3c80]"
        >
          <div className="flex flex-col gap-5 border-b border-[#e9e5db] px-5 py-5 sm:flex-row sm:items-end sm:justify-between sm:px-7 sm:py-6">
            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-[0.15em] text-[#748176]">
                Around {location}
              </p>
              <h2 id="services-title" className="text-2xl font-semibold tracking-tight">
                Service signals
              </h2>
              <p className="mt-1 text-sm text-[#73766e]">
                Reports grouped by provider and service.
              </p>
            </div>
            <div className="flex w-full items-center gap-2 rounded-xl border border-[#ddd9cf] bg-white px-3.5 py-2.5 transition focus-within:border-[#668176] focus-within:ring-4 focus-within:ring-[#668176]/10 sm:max-w-64">
              <FiSearch aria-hidden className="shrink-0 text-[#758078]" />
              <input
                aria-label="Search services"
                placeholder="Find a service"
                className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#92948c]"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
              {hasFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="cursor-pointer rounded-md px-1.5 py-1 text-xs font-semibold text-[#557368] transition hover:bg-[#e8eee8] hover:text-[#173e3c] active:scale-95"
                  aria-label="Clear search and status filter"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          <div className="hidden grid-cols-[minmax(0,2fr)_minmax(120px,1fr)_minmax(160px,1fr)] gap-4 bg-[#f5f3ed] px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#85887f] sm:grid">
            <span>Service</span>
            <span>Current status</span>
            <span>Community reports</span>
          </div>

          <div aria-live="polite" aria-relevant="additions removals">
            {visible.map((service) => {
              const Icon = SERVICE_ICON[service.type];
              const status = STATUS[service.group];
              const percent = (service.reports / MAX_REPORTS) * 100;

              return (
                <article
                  key={service.name}
                  className="dashboard-row grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-3 border-t border-[#eeebe3] px-5 py-4 sm:grid-cols-[minmax(0,2fr)_minmax(120px,1fr)_minmax(160px,1fr)] sm:gap-4 sm:px-7"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#edf0e9] text-[#456b5c]">
                      <Icon aria-hidden size={18} />
                    </span>
                    <span className="min-w-0">
                      <h3 className="truncate font-semibold">{service.name}</h3>
                      <span className="mt-0.5 block text-xs text-[#85887f]">{service.type}</span>
                    </span>
                  </div>

                  <span className={`inline-flex items-center gap-2 justify-self-start rounded-full px-3 py-1.5 text-xs font-semibold ${status.style}`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} />
                    {status.label}
                  </span>

                  <div className="col-span-2 flex items-center gap-3 sm:col-span-1">
                    <div
                      className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#e8e7e0]"
                      role="img"
                      aria-label={`${service.reports} community reports`}
                    >
                      <span
                        className="report-bar block h-full rounded-full bg-[#668176]"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                    <span className="w-16 shrink-0 text-right text-xs tabular-nums text-[#73766e]">
                      {service.reports} reports
                    </span>
                  </div>
                </article>
              );
            })}

            {visible.length === 0 && (
              <div className="px-6 py-14 text-center">
                <p className="font-semibold">No matching services</p>
                <p className="mt-1 text-sm text-[#73766e]">
                  Change your search or clear the selected status.
                </p>
                {hasFilters && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="mt-4 cursor-pointer rounded-lg border border-[#b8c5ba] px-4 py-2 text-sm font-semibold text-[#315e50] transition hover:bg-[#e8eee8] active:scale-95"
                  >
                    Clear filters
                  </button>
                )}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
