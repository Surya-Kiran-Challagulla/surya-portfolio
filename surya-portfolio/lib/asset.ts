const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';

/** Prefix a file in /public with the deployment basePath. */
export function asset(path: string): string {
  return `${BASE}${path.startsWith('/') ? path : `/${path}`}`;
}
