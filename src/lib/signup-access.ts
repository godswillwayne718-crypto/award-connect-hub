import type { Session } from "@supabase/supabase-js";

/** Only a real signed-in session permits entry after signup. */
export function hasSignupAccess(session: Pick<Session, "access_token" | "user"> | null): boolean {
  return Boolean(session?.access_token && session.user?.id);
}
