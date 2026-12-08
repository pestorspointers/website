/**
 * The three short AI ads (everyone, women, men), played straight from Google
 * Drive. They are phone-shaped (9:16), so they sit side by side in tall frames.
 * Each file must stay shared as "Anyone with the link" in Drive to play here.
 */
const ADS = [
  { id: '12F8itNj8mM4iHkR2rgEDyvYJPp7A3ET0', title: 'For Everyone' },
  { id: '18-45VyLBzUJwLQXy7NthZiAv1odhBr_5', title: 'For Women' },
  { id: '1XB37YIW2o4PmAAyVFSPtOKFcWroK6dAq', title: 'For Men' },
];

export default function AdVideos({ heading = 'Is This You?' }) {
  return (
    <section className="bg-[#a9d3ff] text-[#161E2A] py-8 md:py-10">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">{heading}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-sm sm:max-w-none mx-auto">
          {ADS.map((ad) => (
            <figure key={ad.id}>
              <div className="aspect-[9/16] bg-black rounded-lg shadow-lg overflow-hidden">
                <iframe
                  src={`https://drive.google.com/file/d/${ad.id}/preview`}
                  title={`Pestor's Pointers — ${ad.title}`}
                  className="w-full h-full border-0"
                  allow="autoplay; fullscreen"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
              <figcaption className="mt-4 text-xl font-bold text-center">{ad.title}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
