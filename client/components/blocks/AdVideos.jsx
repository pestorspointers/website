'use client';

import { useState } from 'react';

/**
 * The three short AI ads (everyone, women, men), played straight from Google
 * Drive. They are phone-shaped (9:16), so they sit side by side in tall frames.
 * "For Everyone" uses a man-and-woman split of its two narrators,
 * so it doesn't look like the men's ad. Each shows its thumbnail until pressed, then loads Drive's player in its
 * place. Each file must stay shared as "Anyone with the link" in Drive.
 */
const ADS = [
  { id: '12F8itNj8mM4iHkR2rgEDyvYJPp7A3ET0', title: 'For Everyone', poster: '/mirror/posters/ad-everyone-couple.jpg' },
  { id: '18-45VyLBzUJwLQXy7NthZiAv1odhBr_5', title: 'For Women', poster: '/mirror/posters/ad-women.jpg' },
  { id: '1XB37YIW2o4PmAAyVFSPtOKFcWroK6dAq', title: 'For Men', poster: '/mirror/posters/ad-men.jpg' },
];

function AdPlayer({ ad }) {
  const [playing, setPlaying] = useState(false);

  return (
    <figure>
      <div
        className={`relative aspect-[9/16] rounded-lg shadow-lg overflow-hidden isolate ${playing ? 'bg-black' : ''}`}
      >
        {playing ? (
          <iframe
            src={`https://drive.google.com/file/d/${ad.id}/preview`}
            title={`Pestor's Pointers — ${ad.title}`}
            className="absolute inset-0 w-full h-full border-0"
            allow="autoplay; fullscreen"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 block w-full h-full p-0 border-0 cursor-pointer"
            aria-label={`Play the ${ad.title} video`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={ad.poster} alt="" className="absolute -inset-px block w-[calc(100%+2px)] h-[calc(100%+2px)] max-w-none object-cover" />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="w-16 h-16 rounded-full bg-[#f53100] text-white text-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                ▶
              </span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-4 text-xl font-bold text-center">{ad.title}</figcaption>
    </figure>
  );
}

export default function AdVideos({ heading = 'Is This You?' }) {
  return (
    <section className="bg-[#a9d3ff] text-[#161E2A] py-8 md:py-10">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">{heading}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-sm sm:max-w-none mx-auto">
          {ADS.map((ad) => (
            <AdPlayer key={ad.id} ad={ad} />
          ))}
        </div>
      </div>
    </section>
  );
}
