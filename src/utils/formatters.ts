export function formatDateTime(value: string) {
  return new Intl.DateTimeFormat("en-KE", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export function formatDateOnly(value: string) {
  return new Intl.DateTimeFormat("en-KE", {
    dateStyle: "medium",
  }).format(new Date(value));
}

export function formatWeight(value: number | null | undefined) {
  if (value === null || value === undefined) {
    return "--";
  }

  return `${value.toLocaleString("en-KE")} kg`;
}

export function formatCompactNumber(value: number) {
  return new Intl.NumberFormat("en-KE", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
}

export function formatPhone(value: string) {
  if (value.startsWith("+")) {
    return value;
  }

  if (value.startsWith("254")) {
    return `+${value}`;
  }

  return value;
}
