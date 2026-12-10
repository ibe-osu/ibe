/**
 * Shared by the officer seed scripts (scripts/alumni, scripts/recruiters):
 * read a CSV export, refuse to write personal data where git would track
 * it, and embed rows in SQL as one dollar-quoted JSON literal.
 */
import { execFileSync } from "node:child_process";
import { dirname } from "node:path";

export type Row = Record<string, string>;

/** A trimmed CSV cell, or null when blank. */
export const text = (v: string | undefined) => v?.trim() || null;

// RFC 4180: quoted fields may hold commas, newlines and "" escapes.
export function parseCsv(text: string): Row[] {
  const records: string[][] = [];
  let record: string[] = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (c === '"') {
        quoted = false;
      } else {
        field += c;
      }
    } else if (c === '"') {
      quoted = true;
    } else if (c === ",") {
      record.push(field);
      field = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      record.push(field);
      records.push(record);
      record = [];
      field = "";
    } else {
      field += c;
    }
  }
  if (field || record.length) {
    record.push(field);
    records.push(record);
  }

  const [header, ...rows] = records;
  const keys = header.map((h) => h.replace(/^﻿/, "").trim());
  return rows
    .filter((r) => r.some((v) => v.trim()))
    .map((r) => Object.fromEntries(keys.map((k, i) => [k, r[i] ?? ""])));
}

export function refuseTrackedOutput(path: string) {
  try {
    execFileSync("git", ["check-ignore", "-q", path], { cwd: dirname(path) });
  } catch (err) {
    // 1 = inside a repo and not ignored. 128 = not in a repo at all, fine.
    if ((err as { status?: number }).status === 1) {
      throw new Error(`${path} is not git-ignored; write the seed into private/`);
    }
  }
}

export function jsonLiteral(value: unknown) {
  const json = JSON.stringify(value);
  if (json.includes("$seed$")) throw new Error("data contains the $seed$ quote tag");
  return `$seed$${json}$seed$::jsonb`;
}
