/**
 * Admin check with a hardcoded-email fallback.
 *
 * Primary path is still `profiles.role === 'admin'` in the database. The
 * ADMIN_EMAILS fallback exists so a known admin account always gets in even
 * if the DB-side role lookup is wrong, unset, or blocked by RLS — set
 * ADMIN_EMAILS in Vercel (comma-separated emails) to use it.
 */
export function isAdminUser(
  email: string | null | undefined,
  role: string | null | undefined,
): boolean {
  if (role === "admin") return true;

  const allowlist = (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);

  return !!email && allowlist.includes(email.toLowerCase());
}
