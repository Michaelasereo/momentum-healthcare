import { createServerClient } from "@supabase/ssr";
import { io } from "next/cache";
import { cookies } from "next/headers";

/** Cookie-aware client for the admin CMS (signed-in staff). */
export async function serverClient() {
  // Supabase reads the clock while restoring the session; keep that out of prerendering.
  await io();
  const cookieStore = await cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll: () => cookieStore.getAll(),
        setAll: (toSet) => {
          try {
            toSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
          } catch {
            // Called from a Server Component; the proxy refreshes the session instead.
          }
        },
      },
    },
  );
}

export type Role = "admin" | "operations" | "sales";

/** Returns the signed-in staff member and role, or null. */
export async function getStaff() {
  const supabase = await serverClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  const { data } = await supabase.from("staff").select("role, full_name").eq("id", user.id).single();
  if (!data) return null;
  return { id: user.id, email: user.email, role: data.role as Role, name: data.full_name as string };
}
