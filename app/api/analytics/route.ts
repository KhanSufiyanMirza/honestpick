import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "",
  process.env.SUPABASE_SERVICE_ROLE_KEY || ""
);

export async function GET(request: NextRequest) {
  const token = request.nextUrl.searchParams.get("token");
  if (!token || token !== process.env.ANALYTICS_SECRET) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const period = request.nextUrl.searchParams.get("period") === "30d" ? 30 : 7;
  const since = new Date(Date.now() - period * 86_400_000).toISOString();

  const [clicksByCategory, clicksByItem] = await Promise.all([
    supabase
      .from("click_events")
      .select("category")
      .gte("created_at", since)
      .then(({ data }) => countBy(data || [], "category")),

    supabase
      .from("click_events")
      .select("category, item_id")
      .gte("created_at", since)
      .then(({ data }) =>
        countBy(
          (data || []).map((r) => ({ key: `${r.category}/${r.item_id}` })),
          "key"
        )
      ),
  ]);

  return NextResponse.json({
    period: `${period}d`,
    since,
    clicks_by_category: clicksByCategory,
    clicks_by_item: clicksByItem,
  });
}

function countBy<T extends Record<string, unknown>>(
  rows: T[],
  key: keyof T
): Record<string, number> {
  const map: Record<string, number> = {};
  for (const row of rows) {
    const val = String(row[key] ?? "unknown");
    map[val] = (map[val] || 0) + 1;
  }
  return Object.fromEntries(
    Object.entries(map).sort(([, a], [, b]) => b - a)
  );
}
