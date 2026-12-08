/**
 * Under the quiz page's hero: what the quiz shows you, as three picture
 * cards, then one more button to start it.
 */
const STEPS = [
  {
    image: '/mirror/quiz/where-you-are.jpg',
    title: 'See where you are',
    body: 'A few honest questions about how life feels right now: stuck, searching, or starting to climb.',
  },
  {
    image: '/mirror/quiz/your-stage.jpg',
    title: 'Find your stage',
    body: 'Learn which of the 7 Stages of Life you are in, and what that stage is really about.',
  },
  {
    image: '/mirror/quiz/next-step.jpg',
    title: 'Take your next step',
    body: 'Get clear direction on what to work on next, so you can start moving forward.',
  },
];

export default function QuizSteps({ quizUrl }) {
  return (
    <section className="bg-white text-[#161E2A] py-8 md:py-10">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">What you&rsquo;ll discover</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {STEPS.map((step, i) => (
            <div key={step.title} className="rounded-2xl overflow-hidden shadow-md bg-[#a9d3ff] flex flex-col">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={step.image} alt="" className="w-full aspect-video object-cover" loading="lazy" />
              <div className="p-6 text-center flex-1">
                <p className="text-sm font-bold text-[#f53100] mb-1">Step {i + 1}</p>
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="leading-relaxed text-[#161E2A]/80">{step.body}</p>
              </div>
            </div>
          ))}
        </div>
        {quizUrl && (
          <div className="text-center mt-10">
            <a
              href={quizUrl}
              className="inline-block px-8 py-4 font-bold rounded-lg bg-[#f53100] text-white hover:bg-[#d42a00] transition-colors"
            >
              Start the quiz
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
