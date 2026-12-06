/**
 * The newest post on each social account, for the Stay Connected page.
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

/**
 * Instagram only hands out posts to an account's own access token. Set
 * INSTAGRAM_ACCESS_TOKEN (Instagram API with Instagram Login) in the hosting
 * environment to switch this on. Those tokens last 60 days, so each use here
 * also asks Instagram to extend it.
 */
export async function latestInstagramPost() {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (!token) return null;

  try {
    const fields = 'id,media_type,media_url,thumbnail_url,permalink,caption';
    const res = await fetch(
      `https://graph.instagram.com/me/media?fields=${fields}&limit=1&access_token=${encodeURIComponent(token)}`,
      { next: { revalidate: HOUR } }
    );
    if (!res.ok) {
      console.error('Instagram feed failed:', res.status);
      return null;
    }
    const post = (await res.json()).data?.[0];
    if (!post) return null;

    fetch(
      `https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=${encodeURIComponent(token)}`,
      { next: { revalidate: 7 * 24 * HOUR } }
    ).catch(() => {});

    return {
      isVideo: post.media_type === 'VIDEO',
      mediaUrl: post.media_url,
      poster: post.thumbnail_url ?? post.media_url,
      permalink: post.permalink,
      caption: post.caption ?? '',
    };
  } catch {
    return null;
  }
}
