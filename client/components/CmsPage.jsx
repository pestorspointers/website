import Link from 'next/link';
import PublicNav from '@/components/PublicNav';
import PublicFooter from '@/components/PublicFooter';
import BlockRenderer from '@/components/blocks/BlockRenderer';
import VideoShowcase from '@/components/blocks/VideoShowcase';
import AdVideos from '@/components/blocks/AdVideos';
import PageImage from '@/components/blocks/PageImage';
import PhotoBanner from '@/components/blocks/PhotoBanner';
import QuizSteps from '@/components/blocks/QuizSteps';
import SocialFeeds from '@/components/blocks/SocialFeeds';
import { getPage } from '@/lib/pages';

/** Videos shown inside a page's hero, above its headline. */
const HERO_VIDEOS = {
  home: {
    src: '/api/home-video',
    poster: '/mirror/video-thumb.jpg',
    title: "Introduction to Pestor's Pointers",
    solidBackground: true,
  },
};

/**
 * Sections shown directly under a page's hero: the Discover More videos, and
 * pictures from the Kajabi pages that the page builder copy didn't include.
 */
const AFTER_HERO = {
  'discover-more': () => (
    <>
      <VideoShowcase
        heading="Watch & Discover More"
        videos={['my-story', 'my-method', 'common-objections', 'testimonials']}
      />
      <AdVideos />
    </>
  ),
  contact: () => (
    <PageImage
      src="/mirror/contact-jeremy-husky.jpg"
      alt="Jeremy Pestor with his husky"
      maxWidth="max-w-xl"
      compact
    />
  ),
};

/**
 * Sections shown just above a page's last block. On About, the S.i.T.i.N.G.
 * photo sits between "This program focuses…" and "Ready to take your next step?".
 */
const BEFORE_LAST = {
  about: () => (
    <PageImage
      src="/mirror/extra-9061f2.jpg"
      alt="Jeremy Pestor of S.i.T.i.N.G. Outreach — Standing In The Increasingly Neglected Gap"
      maxWidth="max-w-2xl"
      background="bg-[#a9d3ff]"
      compact
    />
  ),
};

/**
 * Colour changes to sections stored in the page builder. On About, the
 * "My passion is helping people" section with Jeremy's portrait sits on the
 * site's light blue ("navy" is the light-blue option's stored name).
 */
const compact = (block) => ({ ...block, content: { ...block.content, compact: true } });

const BLOCK_OVERRIDES = {
  // The same tight spacing between every section on Home.
  home: compact,
  contact: (block) => (block.type === 'hero' ? block : compact(block)),
  'stay-connected': (block) => {
    if (block.type === 'hero') return block;
    const next = compact(block);
    // "Follow along": YouTube has its own section below, so it's left out here.
    if (/^follow along$/i.test(next.content.heading ?? '')) {
      next.content.body =
        "Follow Pestor's Pointers on Instagram, TikTok, and Facebook/Meta for daily life advice and encouraging content.";
    }
    return next;
  },
  about: (block) => {
    // A shorter hero, so the page gets going sooner.
    if (block.type === 'hero') return compact(block);
    if (block.type !== 'richText') return block;
    // Tighter spacing on About, so the page reads as one piece.
    const content = { ...block.content, compact: true };
    // The passion paragraph sits in a white box on the light blue.
    if (content.image === '/mirror/jeremy-portrait.jpg') {
      // flushTop brings the round portrait up closer to the hero.
      Object.assign(content, { background: 'navy', boxed: true, flushTop: true });
    }
    // "This program focuses on rebuilding from the inside out" sits on brand red.
    if (/rebuilding from the inside out/i.test(content.heading ?? '')) {
      Object.assign(content, { background: 'accent', boxed: true });
    }
    // "• confidence" in the "This program focuses…" list starts with a capital.
    if (typeof content.body === 'string') {
      content.body = content.body.replace(/(^|\n|•\s*)confidence\b/g, "$1Confidence");
    }
    return { ...block, content };
  },
};

/**
 * Section order changes. On Home, the video hero (VSL through the quiz button)
 * moves down to sit right above the closing "Ready to stop overthinking" call
 * to action, so "Feel Like Something's Missing" and "Your Solution" lead.
 */
const BLOCK_ORDER = {
  home: (blocks) => {
    const hero = blocks.find((block) => block.type === 'hero');
    if (!hero || blocks.length < 3) return blocks;
    const rest = blocks.filter((block) => block !== hero);
    return [...rest.slice(0, -1), hero, rest.at(-1)];
  },
};

/** Sections added after a page's last block, e.g. under Stay Connected's links. */
const PAGE_END = {
  // The quiz page was a lone hero; this adds what the quiz shows you.
  quiz: (blocks) => (
    <>
      <PhotoBanner src="/mirror/banners/clouds.jpg" alt="A man standing before light breaking through the clouds" />
      <QuizSteps quizUrl={blocks.find((b) => b.type === 'hero')?.content?.ctaHref} />
    </>
  ),
};

const headingMatches = (block, pattern) => pattern.test(block.content?.heading ?? '');

/**
 * Wide pictures placed between a page's sections, to break the page up. Each
 * returns the picture to show after a given block, or nothing.
 */
const BANNERS = {
  home: (block) => {
    if (headingMatches(block, /something.s missing/i)) {
      return <PhotoBanner src="/mirror/banners/hikers.jpg" alt="Two hikers walking toward the mountains" />;
    }
    // Between the quiz hero and "Ready to stop overthinking".
    if (block.type === 'hero') {
      return <PhotoBanner src="/mirror/banners/summit.jpg" alt="A hiker with arms raised at the top of a mountain pass" />;
    }
    return null;
  },
  // The bridge, then the latest YouTube video, right under the hero.
  'stay-connected': (block) =>
    block.type === 'hero' ? (
      <>
        <PhotoBanner src="/mirror/banners/bridge.jpg" alt="A bridge spanning a canyon: the connection between where you are and where you are going" />
        <SocialFeeds showLinks={false} />
      </>
    ) : null,
  // The whole picture, uncropped, so it is not too close up.
  contact: (block) => {
    // Between "You've got questions" and "Looking for a side gig?".
    if (headingMatches(block, /questions/i)) {
      return <PageImage src="/mirror/banners/hammock.jpg" alt="Relaxing in a hammock by the sea" compact />;
    }
    // Under "Become an Affiliate", on the same light grey as that section.
    if (headingMatches(block, /side gig/i)) {
      return (
        <PageImage
          src="/mirror/banners/helping-hand.jpg"
          alt="One hiker helping another up a hill at sunset"
          background="bg-gray-50"
          compact
        />
      );
    }
    return null;
  },
};

/**
 * Renders a page built in the admin page builder. The three system pages
 * (home, about, contact) each map to a route that hands its slug to this.
 */
export default async function CmsPage({ slug }) {
  const page = await getPage(slug);
  let blocks = page?.blocks ?? [];
  if (BLOCK_OVERRIDES[slug]) blocks = blocks.map(BLOCK_OVERRIDES[slug]);
  if (BLOCK_ORDER[slug]) blocks = BLOCK_ORDER[slug](blocks);

  return (
    <>
      <PublicNav />

      <main className="min-h-[40vh]">
        {page?.blocks?.length ? (
          BEFORE_LAST[slug] && blocks.length > 1 ? (
            <>
              <BlockRenderer
                blocks={blocks.slice(0, -1)}
                heroVideo={HERO_VIDEOS[slug]}
                afterHero={AFTER_HERO[slug]?.()}
                insertAfter={BANNERS[slug]}
              />
              {BEFORE_LAST[slug]()}
              <BlockRenderer blocks={blocks.slice(-1)} />
            </>
          ) : (
            <BlockRenderer
              blocks={blocks}
              heroVideo={HERO_VIDEOS[slug]}
              afterHero={AFTER_HERO[slug]?.()}
              insertAfter={BANNERS[slug]}
            />
          )
        ) : (
          <EmptyState slug={slug} missing={!page} />
        )}
        {page?.blocks?.length > 0 && PAGE_END[slug]?.(blocks)}
      </main>

      <PublicFooter />
    </>
  );
}

/**
 * Shown when the page has no content yet — on a fresh install, or if someone
 * deletes every section. Points the owner at where to fix it rather than
 * rendering a blank white screen.
 */
function EmptyState({ slug, missing }) {
  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center">
      <h1 className="text-2xl font-bold text-[#161E2A] mb-3">
        {missing ? 'This page has not been set up yet' : 'This page is empty'}
      </h1>
      <p className="text-gray-500 mb-8">
        {missing
          ? `No page with the address "${slug}" exists in the database. Run the seed file in supabase/seed.sql to create the starter pages.`
          : 'Add some sections to it from the admin area.'}
      </p>
      <Link
        href="/admin/pages"
        className="inline-block px-6 py-3 bg-[#f53100] text-white font-semibold rounded-lg hover:bg-[#d42a00] transition-colors"
      >
        Go to the page editor
      </Link>
    </div>
  );
}
