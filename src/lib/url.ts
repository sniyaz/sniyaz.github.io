const rawBase = import.meta.env.BASE_URL || '/';
export const BASE_PATH = rawBase === '/' ? '' : rawBase.replace(/\/+$/, '');

export function withBase(path: string): string {
  if (!path) return BASE_PATH || '/';
  if (/^(?:https?:|mailto:|tel:|#)/.test(path)) return path;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (normalized === '/') return BASE_PATH ? `${BASE_PATH}/` : '/';
  return `${BASE_PATH}${normalized}`;
}
