/**
 * Redirects to a freshly signed URL for one of the free videos in
 * PUBLIC_VIDEOS. Anything not listed there is a 404, so this can never sign a
 * paid lesson. Signing on request keeps expiring links out of cached HTML.
 */

import { PUBLIC_VIDEOS } from '@/lib/server/publicVideos';
import { signSourceUrl } from '@/lib/server/services/sourceUrl';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const EXPIRES_IN = 7200;

export async function GET(_request, { params }) {
  const video = Object.hasOwn(PUBLIC_VIDEOS, params.name) ? PUBLIC_VIDEOS[params.name] : null;
  if (!video) return new Response('Not found', { status: 404 });

  try {
    const url = await signSourceUrl(video.key, EXPIRES_IN);
    return new Response(null, {
      status: 302,
      headers: { Location: url, 'Cache-Control': 'no-store' },
    });
  } catch (err) {
    console.error(`Public video "${params.name}" could not be signed:`, err);
    return new Response('Video unavailable', { status: 503 });
  }
}
