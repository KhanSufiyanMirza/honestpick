"use client";

import { useState, useCallback } from "react";
import { BarChart3, MousePointerClick, Lock, Loader2, ArrowRight } from "lucide-react";

interface AnalyticsData {
  period: string;
  since: string;
  clicks_by_category: Record<string, number>;
  clicks_by_item: Record<string, number>;
}

const CATEGORY_COLORS: Record<string, string> = {
  fitness: "#10b981",
  beauty: "#ec4899",
  pets: "#f59e0b",
  wealth: "#3b82f6",
};

export default function AnalyticsPage() {
  const [token, setToken] = useState("");
  const [period, setPeriod] = useState<"7d" | "30d">("7d");
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [authed, setAuthed] = useState(false);

  const fetchData = useCallback(
    async (t: string, p: string) => {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(`/api/analytics?token=${encodeURIComponent(t)}&period=${p}`);
        if (res.status === 401) {
          setError("Invalid token");
          setAuthed(false);
          return;
        }
        const json = await res.json();
        setData(json);
        setAuthed(true);
      } catch {
        setError("Failed to fetch analytics");
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    fetchData(token, period);
  };

  const handlePeriodChange = (p: "7d" | "30d") => {
    setPeriod(p);
    if (authed) fetchData(token, p);
  };

  const totalClicks = data
    ? Object.values(data.clicks_by_category).reduce((a, b) => a + b, 0)
    : 0;

  const categoryCount = data ? Object.keys(data.clicks_by_category).length : 0;
  const topItem = data
    ? Object.entries(data.clicks_by_item).sort(([, a], [, b]) => b - a)[0]
    : null;

  if (!authed) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-neutral-50 p-6 dark:bg-neutral-950">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-sm space-y-6 rounded-2xl border border-neutral-200 bg-white p-8 shadow-lg dark:border-neutral-800 dark:bg-neutral-900"
        >
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-neutral-100 dark:bg-neutral-800">
              <Lock className="h-5 w-5 text-neutral-500" />
            </div>
            <h1 className="text-xl font-bold text-neutral-900 dark:text-white">
              Analytics Dashboard
            </h1>
            <p className="mt-1 text-sm text-neutral-500">
              Enter your analytics token to continue
            </p>
          </div>

          <div>
            <input
              type="password"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="Analytics token"
              required
              className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-400 focus:outline-none dark:border-neutral-700 dark:bg-neutral-800 dark:text-white"
            />
          </div>

          {error && (
            <p className="text-center text-sm font-medium text-red-500">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-neutral-900 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-60 dark:bg-white dark:text-neutral-900"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <>
                <span>View Dashboard</span>
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </form>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-neutral-50 dark:bg-neutral-950">
      <div className="mx-auto max-w-4xl px-6 py-10">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">
              HonestPicks Analytics
            </h1>
            <p className="mt-1 text-sm text-neutral-500">
              Affiliate click tracking &middot; Since{" "}
              {data ? new Date(data.since).toLocaleDateString() : "—"}
            </p>
          </div>

          <div className="flex gap-2">
            {(["7d", "30d"] as const).map((p) => (
              <button
                key={p}
                onClick={() => handlePeriodChange(p)}
                disabled={loading}
                className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                  period === p
                    ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
                    : "bg-white text-neutral-600 border border-neutral-200 hover:bg-neutral-100 dark:bg-neutral-800 dark:text-neutral-300 dark:border-neutral-700 dark:hover:bg-neutral-700"
                }`}
              >
                {p === "7d" ? "7 Days" : "30 Days"}
              </button>
            ))}
          </div>
        </div>

        {loading && (
          <div className="flex justify-center py-20">
            <Loader2 className="h-6 w-6 animate-spin text-neutral-400" />
          </div>
        )}

        {data && !loading && (
          <div className="space-y-8">
            {/* Stat Cards */}
            <div className="grid gap-4 sm:grid-cols-3">
              <StatCard
                label="Total Clicks"
                value={totalClicks}
                icon={<MousePointerClick className="h-5 w-5" />}
              />
              <StatCard
                label="Categories Active"
                value={categoryCount}
                icon={<BarChart3 className="h-5 w-5" />}
              />
              <StatCard
                label="Top Item"
                value={topItem ? topItem[1] : 0}
                subtitle={topItem ? topItem[0].replace("/", " / ") : "—"}
                icon={<ArrowRight className="h-5 w-5" />}
              />
            </div>

            {/* Clicks by Category */}
            <section className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
              <h2 className="mb-5 text-sm font-bold uppercase tracking-wider text-neutral-400">
                Clicks by Category
              </h2>
              {Object.keys(data.clicks_by_category).length === 0 ? (
                <p className="py-8 text-center text-sm text-neutral-400">
                  No click data for this period
                </p>
              ) : (
                <div className="space-y-4">
                  {Object.entries(data.clicks_by_category).map(([cat, count]) => (
                    <BarRow
                      key={cat}
                      label={cat}
                      value={count}
                      max={totalClicks}
                      color={CATEGORY_COLORS[cat] || "#6b7280"}
                    />
                  ))}
                </div>
              )}
            </section>

            {/* Clicks by Item */}
            <section className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
              <h2 className="mb-5 text-sm font-bold uppercase tracking-wider text-neutral-400">
                Clicks by Item
              </h2>
              {Object.keys(data.clicks_by_item).length === 0 ? (
                <p className="py-8 text-center text-sm text-neutral-400">
                  No click data for this period
                </p>
              ) : (
                <div className="space-y-4">
                  {Object.entries(data.clicks_by_item).map(([key, count]) => {
                    const cat = key.split("/")[0];
                    return (
                      <BarRow
                        key={key}
                        label={key.replace("/", " / ")}
                        value={count}
                        max={Math.max(...Object.values(data.clicks_by_item))}
                        color={CATEGORY_COLORS[cat] || "#6b7280"}
                      />
                    );
                  })}
                </div>
              )}
            </section>
          </div>
        )}
      </div>
    </main>
  );
}

function StatCard({
  label,
  value,
  subtitle,
  icon,
}: {
  label: string;
  value: number;
  subtitle?: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-4 rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-neutral-100 text-neutral-500 dark:bg-neutral-800">
        {icon}
      </div>
      <div>
        <p className="text-2xl font-bold text-neutral-900 dark:text-white">
          {value.toLocaleString()}
        </p>
        <p className="text-xs font-medium text-neutral-500">{label}</p>
        {subtitle && (
          <p className="mt-0.5 text-xs text-neutral-400 capitalize">{subtitle}</p>
        )}
      </div>
    </div>
  );
}

function BarRow({
  label,
  value,
  max,
  color,
}: {
  label: string;
  value: number;
  max: number;
  color: string;
}) {
  const pct = max > 0 ? (value / max) * 100 : 0;

  return (
    <div className="group">
      <div className="mb-1.5 flex items-center justify-between">
        <span className="text-sm font-medium capitalize text-neutral-700 dark:text-neutral-300">
          {label}
        </span>
        <span className="text-sm font-bold tabular-nums text-neutral-900 dark:text-white">
          {value.toLocaleString()}
        </span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-neutral-100 dark:bg-neutral-800">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${Math.max(pct, 2)}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}
