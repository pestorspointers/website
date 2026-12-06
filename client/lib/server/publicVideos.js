/**
 * Free videos anyone may watch, with no sign-in and no purchase.
 *
 * The public video route only signs keys listed here, so nothing in a request
 * can make it hand out a paid lesson. Adding a video means adding it here.
 * Posters are the thumbnails these videos had on Kajabi.
 */
export const PUBLIC_VIDEOS = {
  'my-story': {
    key: 'uploads/raw/wistia-a71nhijy63/original.mp4',
    title: 'My Story',
    poster: '/mirror/posters/my-story.jpg',
  },
  'my-method': {
    key: 'uploads/raw/wistia-imfn24d9dy/original.mp4',
    title: 'My Method',
    poster: '/mirror/posters/my-method.jpg',
  },
  'common-objections': {
    key: 'uploads/raw/wistia-772p5wa3px/original.mp4',
    title: 'Common Objections & Criticisms',
    poster: '/mirror/posters/common-objections.jpg',
  },
  testimonials: {
    key: 'uploads/raw/wistia-x5x30kiubw/original.mp4',
    title: 'Testimonials',
    poster: '/mirror/posters/testimonials.jpg',
  },
  // Courses page: the "Deeper Dive" video and the seven stage intros.
  'deeper-dive': {
    key: 'uploads/raw/wistia-9ypbi6sqgy/original.mp4',
    title: 'A Deeper Dive Into the 42-Day Course',
    poster: '/mirror/posters/deeper-dive.jpg',
  },
  'stage-1': {
    key: 'uploads/raw/wistia-p0kbiuw5bz/original.mp4',
    title: 'Stage 1: Drowning in the Ocean',
    poster: '/mirror/posters/stage-1.jpg',
  },
  'stage-2': {
    key: 'uploads/raw/wistia-pvo4rg2o55/original.mp4',
    title: 'Stage 2: Head Barely Above Water',
    poster: '/mirror/posters/stage-2.jpg',
  },
  'stage-3': {
    key: 'uploads/raw/wistia-wteon82db9/original.mp4',
    title: 'Stage 3: Reaching the Island',
    poster: '/mirror/posters/stage-3.jpg',
  },
  'stage-4': {
    key: 'uploads/raw/wistia-er7akpxwi7/original.mp4',
    title: 'Stage 4: Leaving the Island in Your Lifeboat',
    poster: '/mirror/posters/stage-4.jpg',
  },
  'stage-5': {
    key: 'uploads/raw/wistia-xrgdaxs80x/original.mp4',
    title: 'Stage 5: Reaching the Shoreline',
    poster: '/mirror/posters/stage-5.jpg',
  },
  'stage-6': {
    key: 'uploads/raw/wistia-y5mq6oswg3/original.mp4',
    title: 'Stage 6: Climbing the Mountain',
    poster: '/mirror/posters/stage-6.jpg',
  },
  'stage-7': {
    key: 'uploads/raw/wistia-68h137r0e1/original.mp4',
    title: 'Stage 7: Reaching the Summit',
    poster: '/mirror/posters/stage-7.jpg',
  },
};
