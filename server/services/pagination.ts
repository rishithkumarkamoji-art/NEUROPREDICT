type PaginationResult =
  | { valid: true; page: number; limit: number }
  | { valid: false; error: string };

function positiveInteger(value: unknown): number | null {
  if (typeof value !== 'number' && (typeof value !== 'string' || !/^\d+$/.test(value))) {
    return null;
  }
  const number = Number(value);
  return Number.isSafeInteger(number) && number > 0 ? number : null;
}

export function parsePagination(
  query: { page?: unknown; limit?: unknown },
  defaultLimit: number
): PaginationResult {
  const page = query.page === undefined ? 1 : positiveInteger(query.page);
  const requestedLimit = query.limit === undefined ? defaultLimit : positiveInteger(query.limit);
  if (page === null) return { valid: false, error: 'Page must be a positive integer.' };
  if (requestedLimit === null) return { valid: false, error: 'Limit must be a positive integer.' };

  const limit = Math.min(100, requestedLimit);
  if (!Number.isSafeInteger(page * limit)) {
    return { valid: false, error: 'Page is too large.' };
  }
  return { valid: true, page, limit };
}
