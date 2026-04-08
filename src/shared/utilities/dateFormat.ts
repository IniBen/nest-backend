export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "short", // e.g., Jan
    day: "2-digit", // e.g., 01
  };
  return date.toLocaleDateString("en-US", options); // Output: Jan 01, 2025
}
