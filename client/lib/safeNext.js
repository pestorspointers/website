/**
 * Where to send someone after they sign in or sign up. Only paths on this site
 * are allowed, so a crafted ?next= link can't bounce visitors to another site.
 */
export function safeNext(value, fallback = '/dashboard') {
  if (typeof value !== 'string') return fallback;
  if (!value.startsWith('/') || value.startsWith('//') || value.startsWith('/\\')) return fallback;
  return value;
}
