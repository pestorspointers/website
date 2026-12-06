'use client';

import { useEffect, useRef, useState } from 'react';

/** The seven life stages, as they appeared on the Kajabi store page. */
const STAGES = [
  { title: 'Drowning in the Ocean', text: 'Feeling stuck, overwhelmed, emotionally exhausted, & unsure how to move forward.' },
  { title: 'Head Barely Above Water', text: 'Searching for clarity, direction, identity, & stability.' },
  { title: 'Reaching the Island', text: 'Beginning to rediscover hope, self-worth, strength, & momentum.' },
  { title: 'Leaving the Island in Your Lifeboat', text: 'Learning healthy boundaries, building confidence, & developing healthier relationships.' },
  { title: 'Reaching the Shoreline', text: 'Feeling called toward something greater in life & beginning to pursue a deeper purpose.' },
  { title: 'Climbing the Mountain', text: 'Building leadership, discipline, & pursuing your unique purpose.' },
  { title: 'Reaching the Summit', text: 'Walking confidently in your purpose, identity, personal fulfillment, & inner peace.' },
];

/**
 * "Want a Deeper Dive Into the 42-Day Course?": one player that starts on the
 * Deeper Dive video, and a list of the seven stages. Clicking a stage loads
 * its intro video into the player and plays it.
 * `posters` maps each video name to its thumbnail.
 */
export default function StagesExplorer({ posters = {} }) {
  const [current, setCurrent] = useState('deeper-dive');
  const [clicked, setClicked] = useState(0);
  const playerRef = useRef(null);

  // After a stage is clicked and its video is in the player, start it.
  useEffect(() => {
    const video = playerRef.current;
    if (!clicked || !video) return;
    video.scrollIntoView({ behavior: 'smooth', block: 'center' });
    video.load();
    video.play().catch(() => {});
  }, [clicked]);

  function playStage(n) {
    setCurrent(`stage-${n}`);
    setClicked((c) => c + 1);
  }

  const stageNumber = current.startsWith('stage-') ? Number(current.slice(6)) : null;

  return (
    <section className="bg-[#a9d3ff] text-[#161E2A] py-10 md:py-14">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center text-[#f53100]">
          Want a Deeper Dive Into the 42-Day Course?
        </h2>
        <p className="text-center font-bold italic mt-2 mb-6">
          (Click the links below to discover more about each individual life stage)
        </p>

        <video
          ref={playerRef}
          className="block w-full aspect-video bg-black rounded-lg shadow-lg"
          src={`/api/public-video/${current}`}
          poster={posters[current]}
          controls
          playsInline
          preload="none"
        />
        <p className="mt-3 text-center font-semibold">
          {stageNumber
            ? `Now playing: Stage ${stageNumber}: ${STAGES[stageNumber - 1].title}`
            : 'A Deeper Dive Into the 42-Day Course'}
        </p>

        <div className="bg-white rounded-2xl shadow-md mt-8 p-6 md:p-8">
          <h3 className="text-2xl md:text-3xl font-extrabold text-center">
            Explore the Challenges of the 7 Stages of Life
          </h3>
          <p className="text-lg font-semibold italic text-center mt-3 mb-6">
            Many people experience multiple stages at once. Each stage is designed to help you better
            understand where you are in life &amp; how to begin moving forward.
          </p>

          <ol className="space-y-3">
            {STAGES.map((stage, i) => {
              const n = i + 1;
              const active = stageNumber === n;
              return (
                <li key={n}>
                  <button
                    type="button"
                    onClick={() => playStage(n)}
                    className={`w-full text-center rounded-xl px-4 py-4 transition-colors border-2 ${
                      active
                        ? 'bg-[#f53100] border-[#f53100] text-white'
                        : 'bg-gray-50 border-transparent hover:border-[#f53100]'
                    }`}
                  >
                    <span className="block text-xl font-extrabold">
                      Stage {n}: {stage.title}
                    </span>
                    <span className={`block font-semibold mt-1 ${active ? 'text-white' : 'text-gray-700'}`}>
                      {stage.text}
                    </span>
                    <span className={`inline-block mt-2 text-sm font-bold ${active ? 'text-white' : 'text-[#f53100]'}`}>
                      ▶ {active ? 'Playing' : `Watch the Stage ${n} intro`}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
