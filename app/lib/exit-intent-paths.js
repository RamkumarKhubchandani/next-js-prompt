const ALLOWED_EXACT = ['/', '/mentorship', '/job-support'];
const ALLOWED_PREFIXES = ['/mentors/'];

export function isExitIntentAllowed(pathname) {
  if (!pathname || typeof pathname !== 'string') return false;
  const normalized = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  if (!normalized) return false;
  return (
    ALLOWED_EXACT.includes(normalized) ||
    ALLOWED_PREFIXES.some((prefix) => normalized.startsWith(prefix))
  );
}
