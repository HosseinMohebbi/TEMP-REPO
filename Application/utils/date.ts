import { toEnglishDigits } from "@/Application/utils/toPersianDigits";

function normalizeDateInput(value: string): string {
  return toEnglishDigits(value.trim()).replace(/\//g, "-");
}

/** Converts an HTML date input value (yyyy-MM-dd) to ISO UTC midnight. */
export function dateInputToIso(value: string): string {
  const normalized = normalizeDateInput(value);
  const date = new Date(`${normalized}T00:00:00.000Z`);

  if (Number.isNaN(date.getTime())) {
    throw new Error(`تاریخ نامعتبر است: ${value}`);
  }

  return date.toISOString();
}

/** Converts an ISO datetime string to an HTML date input value. */
export function isoToDateInput(value: string | null | undefined): string {
  if (!value) {
    return "";
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return date.toISOString().slice(0, 10);
}

export function formatIsoDateFa(value: string | null | undefined): string {
  if (!value) {
    return "—";
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return date.toLocaleDateString("fa-IR");
}

export function isEndBeforeStart(
  startDate: string,
  endDate: string | null | undefined,
): boolean {
  if (!endDate) {
    return false;
  }

  const start = new Date(`${normalizeDateInput(startDate)}T00:00:00.000Z`);
  const end = new Date(`${normalizeDateInput(endDate)}T00:00:00.000Z`);

  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return false;
  }

  return end < start;
}
