/**
 * A wide picture strip used to break up a page between sections. The images
 * in /mirror/banners are pre-cropped to 5:2 so nothing important is cut off.
 */
export default function PhotoBanner({ src, alt = '', background = 'bg-white' }) {
  if (!src) return null;
  return (
    <section className={`${background} py-6 md:py-8`}>
      <div className="max-w-5xl mx-auto px-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          className="block w-full aspect-[5/2] object-cover rounded-xl shadow-lg"
          loading="lazy"
        />
      </div>
    </section>
  );
}
