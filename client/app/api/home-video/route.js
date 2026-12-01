/**
 * The homepage sales video (VSL_1_-_MASTER.mp4).
 *
 * The bucket is private, so this redirects to a freshly signed URL. Signing on
 * request, rather than in the page, keeps an expiring link out of cached HTML.
 *
 * Public on purpose, and safe because the key is fixed: nothing in the request
 * can make it sign a different (paid) video.
 */

import { signSourceUrl } from '@/lib/server/services/sourceUrl';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const KEY = 'uploads/raw/wistia-2am1ihye3z/original.mp4';
const EXPIRES_IN = 7200;

export async function GET() {
  try {
    const url = await signSourceUrl(KEY, EXPIRES_IN);
    return new Response(null, {
      status: 302,
      headers: { Location: url, 'Cache-Control': 'no-store' },
    });
  } catch (err) {
    console.error('Homepage video could not be signed:', err);
    return new Response('Video unavailable', { status: 503 });
  }
}
