/** One centred picture, for images carried over from the Kajabi pages. */
export default function PageImage({
  src,
  alt,
  maxWidth = 'max-w-3xl',
  background = 'bg-white',
  compact = false,
}) {
  if (!src) return null;

  return (
    <section className={`${background} ${compact ? 'py-6 md:py-8' : 'py-12 md:py-16'}`}>
      <div className={`${maxWidth} mx-auto px-4`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} className="block w-full h-auto rounded-xl shadow-lg" loading="lazy" />
      </div>
    </section>
  );
}
