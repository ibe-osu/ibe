import { INDUSTRIES, type Industry } from "@/lib/alumni/industry";

/**
 * What the recruiter database page sends to the browser, grouped by company.
 * Built on the server in src/app/members/recruiter-database/page.tsx from
 * the member's RLS-scoped query (migration 0009).
 */
export interface RecruiterContact {
  name: string | null;
  role: string | null;
  email: string | null;
}

export interface RecruiterCompany {
  company: string;
  industry: Industry;
  sponsorship: "Program sponsor" | "Capstone sponsor" | null;
  alumniAtCompany: boolean;
  /** Main contact first. */
  contacts: RecruiterContact[];
}

export interface RecruiterRow {
  company: string;
  industry: Industry;
  sponsorship: RecruiterCompany["sponsorship"];
  alumni_at_company: boolean;
  position: number;
  name: string | null;
  role: string | null;
  email: string | null;
}

/** Rows ordered by company, then position, folded into one entry per company. */
export function groupByCompany(rows: RecruiterRow[]): RecruiterCompany[] {
  const byCompany = new Map<string, RecruiterCompany>();
  for (const r of rows) {
    let entry = byCompany.get(r.company);
    if (!entry) {
      entry = {
        company: r.company,
        industry: r.industry,
        sponsorship: r.sponsorship,
        alumniAtCompany: r.alumni_at_company,
        contacts: [],
      };
      byCompany.set(r.company, entry);
    }
    entry.contacts.push({ name: r.name, role: r.role, email: r.email });
  }
  return Array.from(byCompany.values());
}

/** Industries present, in the alumni directory's fixed order, with company counts. */
export function industryCounts(companies: RecruiterCompany[]): { industry: Industry; count: number }[] {
  return INDUSTRIES.map((industry) => ({
    industry,
    count: companies.filter((c) => c.industry === industry).length,
  })).filter((x) => x.count > 0);
}

/** Every word of the query must appear in the company's name, industry or a contact. */
export function matchesCompany(c: RecruiterCompany, query: string): boolean {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return true;
  const text = [c.company, c.industry, c.sponsorship, ...c.contacts.flatMap((p) => [p.name, p.role])]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
  return words.every((w) => text.includes(w));
}
