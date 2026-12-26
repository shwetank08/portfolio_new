/** Resolve a case-study slug to its project, position and the project after it. */
export function findProject<T extends { slug: string }>(
  list: T[],
  slug: string | undefined,
): { project: T; index: number; next: T | null } | null {
  const index = list.findIndex((p) => p.slug === slug);
  if (index === -1) return null;
  const next = list.length > 1 ? list[(index + 1) % list.length] : null;
  return { project: list[index], index, next };
}
