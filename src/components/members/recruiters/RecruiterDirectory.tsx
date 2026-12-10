"use client";

import { memo, useDeferredValue, useMemo, useState } from "react";
import {
  Box,
  Button,
  Chip,
  Container,
  InputAdornment,
  Link,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import type { Industry } from "@/lib/alumni/industry";
import { matchesQuery, parseQuery } from "@/lib/alumni/directory";
import {
  companySearchText,
  industryCounts,
  type RecruiterCompany,
  type RecruiterContact,
} from "@/lib/recruiters/directory";
import { serif } from "@/theme/theme";
import OrgLogo from "@/components/members/alumni/OrgLogo";

interface RecruiterDirectoryProps {
  companies: RecruiterCompany[];
  /** Formatted date the data was last loaded; null when the table is empty. */
  lastUpdated: string | null;
}

/**
 * Search by company or person, filter by industry, one card per company.
 * About 50 companies, so every card renders on the server (readable without
 * JavaScript) and filtering is in the browser.
 */
export default function RecruiterDirectory({ companies, lastUpdated }: RecruiterDirectoryProps) {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [industry, setIndustry] = useState<Industry | null>(null);

  const { industries, searchText, contactCount } = useMemo(
    () => ({
      industries: industryCounts(companies),
      searchText: new Map(companies.map((c) => [c, companySearchText(c)])),
      contactCount: companies.reduce((n, c) => n + c.contacts.length, 0),
    }),
    [companies],
  );
  const results = useMemo(() => {
    const q = parseQuery(deferredQuery);
    return companies.filter(
      (c) => (!industry || c.industry === industry) && matchesQuery(searchText.get(c)!, q),
    );
  }, [companies, searchText, industry, deferredQuery]);

  const clearAll = () => {
    setQuery("");
    setIndustry(null);
  };

  return (
    <Container maxWidth="xl" sx={{ py: { xs: 4, md: 5 } }}>
      <Box sx={{ mb: { xs: 3, md: 4 } }}>
        <Typography variant="overline" component="p" sx={{ color: "primary.main" }}>
          Members
        </Typography>
        <Typography variant="h3" component="h1">
          Recruiter Database
        </Typography>
        <Typography variant="body1" sx={{ color: "text.secondary", maxWidth: "62ch", mt: 1 }}>
          {contactCount} contacts at {companies.length} companies that work with
          IBE. Search by company or person, or pick an industry.
        </Typography>
        {lastUpdated && (
          <Typography variant="body2" sx={{ color: "text.secondary", mt: 0.5 }}>
            Last updated {lastUpdated}
          </Typography>
        )}
      </Box>

      <TextField
        fullWidth
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by company, name, or role"
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: "text.secondary" }} />
              </InputAdornment>
            ),
          },
          htmlInput: { "aria-label": "Search companies and contacts" },
        }}
      />

      <Box
        role="group"
        aria-label="Industry"
        sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 2 }}
      >
        <Chip
          label={`All (${companies.length})`}
          onClick={() => setIndustry(null)}
          color="primary"
          variant={industry === null ? "filled" : "outlined"}
          aria-pressed={industry === null}
        />
        {industries.map(({ industry: value, count }) => (
          <Chip
            key={value}
            label={`${value} (${count})`}
            onClick={() => setIndustry(industry === value ? null : value)}
            color="primary"
            variant={industry === value ? "filled" : "outlined"}
            aria-pressed={industry === value}
          />
        ))}
      </Box>

      <Typography
        variant="body2"
        role="status"
        aria-live="polite"
        sx={{ color: "text.secondary", mt: 2 }}
      >
        {results.length === companies.length
          ? `${companies.length} companies`
          : `${results.length} of ${companies.length} companies`}
      </Typography>

      {results.length === 0 ? (
        <Box sx={{ mt: 3, p: { xs: 3, md: 4 }, bgcolor: "background.tint" }}>
          <Typography variant="h5" component="h2">
            No companies match that yet
          </Typography>
          <Typography variant="body1" sx={{ color: "text.secondary", mt: 0.5, mb: 2 }}>
            Try fewer words, or a different industry.
          </Typography>
          <Button onClick={clearAll}>Clear search and industry</Button>
        </Box>
      ) : (
        <Box
          component="ul"
          aria-label="Companies"
          sx={{
            listStyle: "none",
            m: 0,
            mt: 2,
            p: 0,
            display: "grid",
            gap: 2,
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 320px), 1fr))",
            alignItems: "start",
          }}
        >
          {results.map((c) => (
            <li key={c.company}>
              <CompanyCard company={c} />
            </li>
          ))}
        </Box>
      )}
    </Container>
  );
}

// Memoized so typing in the search box doesn't re-render every card.
const CompanyCard = memo(function CompanyCard({ company: c }: { company: RecruiterCompany }) {
  return (
    <Box
      component="article"
      sx={{ border: "1px solid", borderColor: "divider", bgcolor: "background.paper", p: 2.5 }}
    >
      <Box sx={{ display: "flex", gap: 1.5, alignItems: "center" }}>
        <OrgLogo name={c.company} size={32} />
        <Box sx={{ minWidth: 0 }}>
          <Typography
            component="h2"
            sx={{ fontFamily: serif, fontSize: "1.25rem", lineHeight: 1.25 }}
          >
            {c.company}
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            {c.industry}
          </Typography>
        </Box>
      </Box>

      {(c.sponsorship || c.alumniAtCompany) && (
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75, mt: 1.5 }}>
          {c.sponsorship && <Chip label={c.sponsorship} size="small" variant="outlined" color="primary" />}
          {c.alumniAtCompany && <Chip label="IBE alumni here" size="small" variant="outlined" />}
        </Box>
      )}

      <Stack
        component="ul"
        spacing={1.5}
        sx={{ listStyle: "none", m: 0, mt: 2, p: 0, pt: 2, borderTop: "1px solid", borderColor: "divider" }}
      >
        {c.contacts.map((p, i) => (
          <li key={i}>
            <Contact contact={p} />
          </li>
        ))}
      </Stack>
    </Box>
  );
});

function Contact({ contact: p }: { contact: RecruiterContact }) {
  const email = p.email && (
    <Link
      href={`mailto:${p.email}`}
      variant="body2"
      sx={{ display: "inline-block", wordBreak: "break-all" }}
    >
      {p.email}
    </Link>
  );
  // "Name · Role" on one line, the email under it.
  return (
    <Box>
      <Typography variant="body2">
        {p.name && <Box component="span" sx={{ fontWeight: 600 }}>{p.name}</Box>}
        {p.name && p.role && " · "}
        {p.role && <Box component="span" sx={{ color: "text.secondary" }}>{p.role}</Box>}
      </Typography>
      {email}
    </Box>
  );
}
