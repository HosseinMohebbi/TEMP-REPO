const FALLBACK_ERROR = "عملیات ناموفق بود.";

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object";
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function collectStringMessages(value: unknown): string[] {
  if (isNonEmptyString(value)) {
    return [value.trim()];
  }

  if (Array.isArray(value)) {
    return value.flatMap((item) => collectStringMessages(item));
  }

  if (isRecord(value)) {
    return Object.values(value).flatMap((item) => collectStringMessages(item));
  }

  return [];
}

export function getApiErrorMessage(
  payload: unknown,
  fallback: string = FALLBACK_ERROR,
): string {
  if (!isRecord(payload)) {
    return fallback;
  }

  const errors = payload.errors ?? payload.Errors;
  const errorMessages = collectStringMessages(errors);
  if (errorMessages.length > 0) {
    return errorMessages.join(" ");
  }

  for (const key of [
    "message",
    "Message",
    "detail",
    "Detail",
    "title",
    "Title",
  ] as const) {
    const value = payload[key];
    if (isNonEmptyString(value)) {
      return value.trim();
    }
  }

  return fallback;
}

export function getErrorMessage(
  error: unknown,
  fallback: string = FALLBACK_ERROR,
): string {
  if (error instanceof Error && isNonEmptyString(error.message)) {
    return error.message.trim();
  }

  if (isNonEmptyString(error)) {
    return error.trim();
  }

  return fallback;
}
