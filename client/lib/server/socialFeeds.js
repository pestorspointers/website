/**
 * Social accounts, and the newest YouTube video, for the Stay Connected page.
 * Each lookup is cached for an hour and fails quietly: a social site being down
 * should never take the page with it.
 */

export const SOCIAL = {
  youtube: {
    channelId: 'UC2BZ3Y7DqmIYcmiwI2aktug',
    url: 'https://youtube.com/@PestorsPointers',
    handle: '@PestorsPointers',
  },
  tiktok: { username: 'pestorspointers', url: 'https://www.tiktok.com/@pestorspointers', handle: '@pestorspointers' },
  instagram: { url: 'https://www.instagram.com/pestorspointers/', handle: '@pestorspointers' },
};

const HOUR = 3600;

const decode = (s) =>
  s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

/** From the channel's public feed, which needs no API key. */
export async function latestYouTubeVideo() {
  try {
    const res = await fetch(
      `https://www.youtube.com/feeds/videos.xml?channel_id=${SOCIAL.youtube.channelId}`,
      { next: { revalidate: HOUR } }
    );
    if (!res.ok) return null;
    const xml = await res.text();
    const entry = xml.match(/<entry>[\s\S]*?<\/entry>/)?.[0];
    const id = entry?.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1];
    if (!id) return null;
    return { id, title: decode(entry.match(/<title>([^<]*)<\/title>/)?.[1] ?? '') };
  } catch {
    return null;
  }
}
