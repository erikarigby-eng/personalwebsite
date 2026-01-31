export function formatDate(dateISO: string): string {
  const date = new Date(dateISO);
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });
}

