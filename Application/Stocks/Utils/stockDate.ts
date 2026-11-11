/** Converts an HTML date input value (yyyy-MM-dd) to ISO UTC midnight. */
export function dateInputToIso(value: string): string {
  return new Date(`${value}T00:00:00.000Z`).toISOString();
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

  return new Date(`${endDate}T00:00:00.000Z`) <
    new Date(`${startDate}T00:00:00.000Z`);
}
