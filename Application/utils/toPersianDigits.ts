const PERSIAN_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"] as const;

/** Converts Latin digits in a number/string to Persian digits. */
export function toPersianDigits(value: string | number): string {
  return String(value).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)]);
}

/** Converts Persian digits in a string back to Latin digits. */
export function toEnglishDigits(value: string | number): string {
  return String(value).replace(/[۰-۹]/g, (digit) =>
    String(PERSIAN_DIGITS.indexOf(digit as (typeof PERSIAN_DIGITS)[number])),
  );
}
