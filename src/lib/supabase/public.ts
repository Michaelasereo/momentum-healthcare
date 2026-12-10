import { createClient } from "@supabase/supabase-js";

/**
 * Anonymous, cookie-free client for reading published content on public pages.
 * Because it never touches request cookies, pages that use it can be cached
 * with "use cache" and prerendered for crawlers.
 * Returns null when Supabase env vars aren't set yet, so the site still builds.
 */
export function publicClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}
