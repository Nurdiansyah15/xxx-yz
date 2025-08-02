export function cleanFilter<T extends Record<string, unknown>>(filter: T): T {
  return Object.fromEntries(
    Object.entries(filter).filter(([_, v]) => v !== undefined && v !== '' && v !== null),
  ) as T
}
