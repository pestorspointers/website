import PublicNav from '@/components/PublicNav';
import PublicFooter from '@/components/PublicFooter';

const KOFI_URL = 'https://ko-fi.com/pestorspointers';
// Ko-fi's own donation panel, without the supporter feed.
const KOFI_EMBED = `${KOFI_URL}/?hidefeed=true&widget=true&embed=true&preview=true`;

export const metadata = {
  title: 'Donate',
  description:
    "Support Pestor's Pointers and help keep free videos, encouragement, and life guidance coming.",
};

const IMPACT = [
  {
    title: 'Free videos & resources',
    body: 'Keeps the YouTube series, the life stage quiz, and other free content available to anyone who needs it.',
  },
  {
    title: 'Encouragement for people who feel stuck',
    body: 'Helps reach people who feel lost or stuck with real, practical guidance for moving forward.',
  },
  {
    title: 'Reaching more people',
    body: 'Lets Pestor’s Pointers keep growing, so more people can find hope, direction, and purpose.',
  },
];

function DonateButton({ variant = 'primary' }) {
  const styles = {
    primary: 'bg-[#f53100] text-white hover:bg-[#d42a00]',
    light: 'bg-white text-[#f53100] hover:bg-gray-100',
  };
  return (
    <a
      href={KOFI_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-block px-8 py-4 font-bold rounded-lg transition-colors ${styles[variant]}`}
    >
      ☕ Donate on Ko-fi
    </a>
  );
}

export default function DonatePage() {
  return (
    <>
      <PublicNav />

      <main className="min-h-[40vh]">
        {/* Hero: the same light blue as the rest of the site. */}
        <section className="bg-[#a9d3ff] text-[#161E2A]">
          <div className="max-w-4xl mx-auto px-4 py-10 md:py-12 text-center">
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4">
              Support Pestor’s Pointers
            </h1>
            <p className="text-xl md:text-2xl font-semibold mb-8 text-[#161E2A]/85">
              Your gift helps keep free videos, encouragement, and life guidance coming.
            </p>
            <DonateButton />
          </div>
        </section>

        {/* Where the support goes. */}
        <section className="bg-white text-[#161E2A] py-8 md:py-10">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">
              Where your support goes
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {IMPACT.map((item) => (
                <div key={item.title} className="rounded-2xl shadow-md bg-[#a9d3ff] p-6 text-center">
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="leading-relaxed text-[#161E2A]/80">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Ko-fi's donation panel, right on the page. */}
        <section className="bg-[#a9d3ff] text-[#161E2A] py-8 md:py-10">
          <div className="max-w-xl mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-3">Give securely through Ko-fi</h2>
            <p className="text-lg text-[#161E2A]/85 mb-6">
              Give once or monthly, in any amount. No account needed.
            </p>
            <div className="bg-white rounded-2xl shadow-md p-2">
              <iframe
                src={KOFI_EMBED}
                title="Donate to Pestor's Pointers on Ko-fi"
                className="w-full h-[712px] border-0 rounded-xl"
                loading="lazy"
              />
            </div>
            <p className="mt-4 text-sm">
              Don’t see the form?{' '}
              <a
                href={KOFI_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#f53100] underline"
              >
                Open Ko-fi in a new tab
              </a>
            </p>
          </div>
        </section>

        {/* Thank you, on brand red. */}
        <section className="bg-[#f53100] text-white py-8 md:py-10">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-3">Thank you!</h2>
            <p className="text-lg text-gray-100 mb-8">
              Every gift, large or small, makes a difference. Thank you for being part of this
              journey.
            </p>
            <DonateButton variant="light" />
          </div>
        </section>
      </main>

      <PublicFooter />
    </>
  );
}
