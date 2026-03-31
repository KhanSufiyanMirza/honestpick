import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseServiceKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  "";

const supabaseServer = createClient(supabaseUrl, supabaseServiceKey);

const MOBILE_RE = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;
const TABLET_RE = /iPad|Android(?!.*Mobile)/i;

function getDeviceType(ua: string | null): string | null {
  if (!ua) return null;
  if (TABLET_RE.test(ua)) return "tablet";
  if (MOBILE_RE.test(ua)) return "mobile";
  return "desktop";
}

export function extractRequestMeta(headers: Headers) {
  return {
    referrer: headers.get("referer") || null,
    country: headers.get("x-vercel-ip-country") || null,
    region: headers.get("x-vercel-ip-country-region") || null,
    city: headers.get("x-vercel-ip-city") || null,
    device_type: getDeviceType(headers.get("user-agent")),
  };
}

interface ClickEvent {
  category: string;
  item_id: string;
  partner_id: string | null;
  target_url: string;
  referrer: string | null;
  country: string | null;
  region: string | null;
  city: string | null;
  device_type: string | null;
}

/** Fire-and-forget — never blocks the response */
export function trackClick(event: ClickEvent): void {
  supabaseServer
    .from("click_events")
    .insert(event)
    .then(({ error }) => {
      if (error) console.error("[track] click_event insert failed:", error.message);
    });
}
