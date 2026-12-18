const EMAIL_PATTERN = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;
const SECRET_PATTERN = /\b(?:gh[pousr]_[A-Za-z0-9]{20,}|sk-[A-Za-z0-9_-]{20,})\b/g;

/** #1334: shared redaction for error text before it is logged. */
export function redactSensitiveText(value: string | undefined): string | undefined {
  if (!value) return value;
  return value
    .replace(EMAIL_PATTERN, "[email]")
    .replace(SECRET_PATTERN, "[redacted]");
}

/** #1336: detail errors without echoing a URL-derived path field. */
export function detailErrorBody(error: string, detail?: string) {
  return {
    error: redactSensitiveText(error) ?? "Request failed",
    ...(detail ? { detail: redactSensitiveText(detail) } : {}),
  };
}
