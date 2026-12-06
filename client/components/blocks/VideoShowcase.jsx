import { PUBLIC_VIDEOS } from '@/lib/server/publicVideos';

/**
 * A grid of free videos from PUBLIC_VIDEOS, in the order given.
 *
 * preload="metadata" plus #t=1 makes the browser show a frame from each video
 * as its thumbnail. These files keep their index at the start, so that costs
 * well under a megabyte each rather than downloading the video.
 */
export default function VideoShowcase({ heading, videos = [] }) {
  const items = videos.filter((name) => PUBLIC_VIDEOS[name]);
  if (!items.length) return null;

  return (
    <section className="bg-white text-[#161E2A] py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-4">
        {heading && (
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">{heading}</h2>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {items.map((name) => (
            <figure key={name}>
              <video
                className="block w-full aspect-video bg-black rounded-lg shadow-lg"
                src={`/api/public-video/${name}#t=1`}
                aria-label={PUBLIC_VIDEOS[name].title}
                controls
                playsInline
                preload="metadata"
              />
              <figcaption className="mt-4 text-xl font-bold text-center">
                {PUBLIC_VIDEOS[name].title}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
