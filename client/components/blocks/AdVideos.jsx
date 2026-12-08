'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * The three short AI ads (men, everyone, women), played straight from Google
 * Drive. They are phone-shaped (9:16), so they sit side by side in tall frames.
 * Each shows its thumbnail until pressed, then loads Drive's player in its
 * place. Each file must stay shared as "Anyone with the link" in Drive.
 */
const ADS = [
  { id: '1XB37YIW2o4PmAAyVFSPtOKFcWroK6dAq', title: 'For Men', poster: '/mirror/posters/ad-men-flannel.jpg' },
  { id: '12F8itNj8mM4iHkR2rgEDyvYJPp7A3ET0', title: 'For Everyone', poster: '/mirror/posters/ad-everyone-sunset.jpg' },
  { id: '18-45VyLBzUJwLQXy7NthZiAv1odhBr_5', title: 'For Women', poster: '/mirror/posters/ad-women.jpg' },
];

// Drive's player lays itself out for at least 320px of width. In a narrower
// frame it pushes the video right, leaving a black bar on the left. So the
// player is drawn at 360×640 and scaled down to fit, which keeps it centred.
const PLAYER_WIDTH = 360;
const PLAYER_HEIGHT = 640;

function AdPlayer({ ad }) {
  const [playing, setPlaying] = useState(false);
  const [scale, setScale] = useState(1);
  const boxRef = useRef(null);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return undefined;
    const fit = () => setScale(box.clientWidth / PLAYER_WIDTH);
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  return (
    <figure>
      <div
        ref={boxRef}
        className={`relative aspect-[9/16] rounded-lg shadow-lg overflow-hidden isolate ${playing ? 'bg-black' : ''}`}
      >
        {playing ? (
          <iframe
            src={`https://drive.google.com/file/d/${ad.id}/preview`}
            title={`Pestor's Pointers — ${ad.title}`}
            className="absolute top-0 left-0 border-0 origin-top-left"
            style={{ width: PLAYER_WIDTH, height: PLAYER_HEIGHT, transform: `scale(${scale})` }}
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
            <img
              src={ad.poster}
              alt=""
              className="absolute -inset-px block w-[calc(100%+2px)] h-[calc(100%+2px)] max-w-none object-cover"
            />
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
