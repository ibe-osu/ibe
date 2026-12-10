import { Metadata } from "next";
import { Alert, Container } from "@mui/material";
import { lastUpdatedLabel } from "@/lib/lastUpdated";
import { requireAdmin } from "@/lib/auth/guards";
import { createClient } from "@/lib/supabase/server";
import { groupByCompany, type RecruiterRow } from "@/lib/recruiters/directory";
import RecruiterDirectory from "@/components/members/recruiters/RecruiterDirectory";

export const metadata: Metadata = {
  title: "Recruiter Database",
  robots: { index: false, follow: false },
};

// Named columns, never `*`, as on the alumni page.
const SELECT = "company, industry, sponsorship, alumni_at_company, position, name, role, email, updated_at";

// E-board only (admins): gated server-side, then RLS (migration 0010) with
// the officer's own session. Members are sent back to /members.
export default async function RecruiterDatabasePage() {
  // Starts before the admin check, which still runs first; see the alumni
  // database page.
  const query = createClient().then((supabase) =>
    supabase
      .from("recruiter_contacts")
      .select(SELECT)
      .order("company")
      .order("position")
      .overrideTypes<(RecruiterRow & { updated_at: string })[], { merge: false }>(),
  );
  query.catch(() => {}); // a redirect below would otherwise leave it unhandled
  await requireAdmin();
  const { data, error } = await query;
  if (error) {
    console.error("recruiter database query failed:", error.code, error.message);
    return (
      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
        <Alert severity="error">
          The recruiter database couldn&apos;t load. Refresh the page, and if it
          keeps happening, let the tech team know.
        </Alert>
      </Container>
    );
  }

  return <RecruiterDirectory companies={groupByCompany(data)} lastUpdated={lastUpdatedLabel(data)} />;
}
