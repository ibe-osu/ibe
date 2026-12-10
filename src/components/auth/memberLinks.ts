/**
 * Signed-in-only nav links, shared by the desktop nav (AuthNavLinks) and the
 * mobile menu. Cosmetic only: the gate is requireMember() plus RLS.
 */
export const MEMBER_NAV_LINKS = [
  { href: "/members", label: "Members" },
  { href: "/members/alumni-database", label: "Alumni Database" },
  { href: "/members/recruiter-database", label: "Recruiters" },
] as const;
