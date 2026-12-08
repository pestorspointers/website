import { SOCIAL, latestYouTubeVideo } from '@/lib/server/socialFeeds';
import { SocialIcon } from './socialIcons';

/**
 * The newest YouTube video, with links to every social account below it.
 * showLinks={false} leaves the links out where the page lists them already.
 */
export default async function SocialFeeds({ showLinks = true }) {
  const youtube = await latestYouTubeVideo();

  return (
    <section className="bg-white text-[#161E2A] py-8 md:py-10">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-2">Watch the latest</h2>
        <p className="text-center text-gray-600 mb-6">
          The newest video from my YouTube series “From Second Place to Significance.”
        </p>

        {youtube ? (
          <>
            <iframe
              className="block w-full aspect-video rounded-lg shadow-lg"
              src={`https://www.youtube-nocookie.com/embed/${youtube.id}`}
              title={youtube.title || 'Latest YouTube video'}
              loading="lazy"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
            {youtube.title && <p className="mt-3 text-sm text-gray-600 text-center">{youtube.title}</p>}
          </>
        ) : (
          <a
            href={SOCIAL.youtube.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-full aspect-video rounded-lg bg-[#a9d3ff] font-bold text-lg"
          >
            Watch my latest videos on YouTube →
          </a>
        )}

        {showLinks && (
          <>
            <p className="text-center font-semibold mt-8 mb-4">Watch more and follow along</p>
            <div className="flex justify-center gap-5">
              {SOCIAL_LINKS.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Pestor's Pointers on ${label}`}
                  title={label}
                  className="w-14 h-14 rounded-full bg-[#161E2A] text-white flex items-center justify-center hover:bg-[#f53100] transition-colors"
                >
                  <SocialIcon name={label} />
                </a>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

const SOCIAL_LINKS = [
  { label: 'Instagram', href: SOCIAL.instagram.url },
  { label: 'TikTok', href: SOCIAL.tiktok.url },
  { label: 'Facebook', href: 'https://www.facebook.com/Jpestor' },
  { label: 'YouTube', href: SOCIAL.youtube.url },
];
