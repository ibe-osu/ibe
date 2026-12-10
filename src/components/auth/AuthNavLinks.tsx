"use client";

import NavButton from "@/components/general/NavButton";
import { useAuthState } from "@/lib/auth/useAuthState";
import { MEMBER_NAV_LINKS } from "./memberLinks";

/**
 * MEMBER_NAV_LINKS (./memberLinks.ts): signed-in members only. Deliberately
 * render nothing while signed out or loading, rather than a disabled state:
 * these links don't exist for a signed-out visitor, full stop.
 *
 * This is cosmetic only — see src/lib/auth/useAuthState.ts. The actual
 * gate is requireMember() on the /members pages themselves plus RLS.
 */
export default function AuthNavLinks() {
  const auth = useAuthState();

  if (auth.status !== "signed-in") return null;

  return (
    <>
      {MEMBER_NAV_LINKS.map((l) => (
        <NavButton key={l.href} href={l.href}>
          {l.label}
        </NavButton>
      ))}
    </>
  );
}
