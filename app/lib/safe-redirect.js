/**
 * Validates callbackUrl to prevent open redirects.
 * Accepts only relative local paths starting with '/' that do not start with
 * '//' or contain '://', backslashes, whitespace, or ASCII control characters.
 * Otherwise returns the fallback ('/dashboard').
 */
export function safeCallbackUrl(url, fallback = '/dashboard') {
  if (typeof url !== 'string') return fallback;
  if (/[\u0000-\u001f\u007f\s\\]/.test(url)) return fallback;
  if (!url.startsWith('/') || url.startsWith('//') || url.includes('://')) {
    return fallback;
  }
  return url;
}
