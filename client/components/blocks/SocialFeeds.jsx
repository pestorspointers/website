import TikTokEmbed from './TikTokEmbed';
import { SOCIAL, latestInstagramPost, latestYouTubeVideo } from '@/lib/server/socialFeeds';

/** The newest video from YouTube, TikTok and Instagram, side by side. */
export default async function SocialFeeds() {
  const [youtube, instagram] = await Promise.all([latestYouTubeVideo(), latestInstagramPost()]);

  return (
    <section className="bg-white text-[#161E2A] py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-3">Watch the latest</h2>
        <p className="text-center text-gray-600 mb-12">
          My newest posts, straight from each channel.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          <Feed title="Instagram" handle={SOCIAL.instagram.handle} href={SOCIAL.instagram.url}>
            {instagram ? (
              instagram.isVideo ? (
                <video
                  className="block w-full aspect-[9/16] object-cover bg-black rounded-lg"
                  src={instagram.mediaUrl}
                  poster={instagram.poster}
                  controls
                  playsInline
                  preload="none"
                />
              ) : (
                <a href={instagram.permalink} target="_blank" rel="noopener noreferrer">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={instagram.mediaUrl}
                    alt={instagram.caption.slice(0, 120) || 'Latest Instagram post'}
                    className="block w-full aspect-square object-cover rounded-lg"
                  />
                </a>
              )
            ) : (
              <Placeholder href={SOCIAL.instagram.url} label="See my latest posts on Instagram" />
            )}
          </Feed>

          <Feed title="TikTok" handle={SOCIAL.tiktok.handle} href={SOCIAL.tiktok.url}>
            <TikTokEmbed username={SOCIAL.tiktok.username} url={SOCIAL.tiktok.url} />
          </Feed>

          <Feed title="YouTube" handle={SOCIAL.youtube.handle} href={SOCIAL.youtube.url}>
            {youtube ? (
              <iframe
                className="block w-full aspect-video rounded-lg"
                src={`https://www.youtube-nocookie.com/embed/${youtube.id}`}
                title={youtube.title || 'Latest YouTube video'}
                loading="lazy"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            ) : (
              <Placeholder href={SOCIAL.youtube.url} label="Watch my latest videos on YouTube" />
            )}
            {youtube?.title && <p className="mt-3 text-sm text-gray-600">{youtube.title}</p>}
          </Feed>
        </div>
      </div>
    </section>
  );
}

function Feed({ title, handle, href, children }) {
  return (
    <div>
      <h3 className="text-xl font-bold text-center mb-1">Latest on {title}</h3>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="block text-center text-sm text-[#f53100] font-semibold mb-4 hover:underline"
      >
        Follow {handle}
      </a>
      {children}
    </div>
  );
}

function Placeholder({ href, label }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-center w-full aspect-square rounded-lg bg-[#a9d3ff] text-[#161E2A] font-bold text-lg text-center px-6 hover:opacity-90 transition-opacity"
    >
      {label} →
    </a>
  );
}
