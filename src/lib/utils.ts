import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Parse a "YYYY-MM-DD" date as a local calendar date.
 * `new Date("2026-12-17")` is read as midnight UTC, which shows as the day before
 * anywhere west of UTC (e.g. California), so blog dates displayed one day early.
 */
export function parseLocalDate(ymd: string): Date {
  const [y, m, d] = ymd.split("-").map(Number);
  return new Date(y, m - 1, d);
}
