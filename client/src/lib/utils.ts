/** Tiny class-name joiner. Kept local so no extra dependency is shipped. */
type ClassValue = string | number | null | false | undefined;

export function cn(...values: ClassValue[]): string {
  return values.filter(Boolean).join(" ");
}
