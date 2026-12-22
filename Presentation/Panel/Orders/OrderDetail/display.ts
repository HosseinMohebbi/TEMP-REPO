import { formatIsoDateFa } from "@/Application/utils/date";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";

export function displayOrderDetailDate(value: string): string {
  const trimmed = value.trim();
  if (!trimmed || trimmed === "—") {
    return "—";
  }

  if (/^\d{4}-\d{2}-\d{2}/.test(trimmed)) {
    return toPersianDigits(formatIsoDateFa(trimmed));
  }

  return toPersianDigits(trimmed);
}

export function displayOrderDetailValue(value: string): string {
  const trimmed = value.trim();
  if (!trimmed || trimmed === "—") {
    return "—";
  }

  return toPersianDigits(trimmed);
}
