// Tiny className combiner (no external dep).
export function cn(...parts: Array<string | number | false | null | undefined>): string {
  return parts.filter((p): p is string => typeof p === 'string').join(' ');
}
