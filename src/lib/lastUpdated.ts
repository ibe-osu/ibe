/**
 * "December 9, 2026" from the newest updated_at, or null for no rows. The
 * seed scripts stamp every row each time they run, so the newest updated_at
 * is when the data was last loaded. Formatted on the server, in Ohio time.
 */
export function lastUpdatedLabel(rows: { updated_at: string }[]): string | null {
  const newest = rows.reduce((max, row) => (row.updated_at > max ? row.updated_at : max), "");
  return newest
    ? new Date(newest).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "America/New_York" })
    : null;
}
