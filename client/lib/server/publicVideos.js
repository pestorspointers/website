/**
 * Free videos anyone may watch, with no sign-in and no purchase.
 *
 * The public video route only signs keys listed here, so nothing in a request
 * can make it hand out a paid lesson. Adding a video means adding it here.
 */
export const PUBLIC_VIDEOS = {
  'my-story': { key: 'uploads/raw/wistia-a71nhijy63/original.mp4', title: 'My Story' },
  'my-method': { key: 'uploads/raw/wistia-imfn24d9dy/original.mp4', title: 'My Method' },
  'common-objections': {
    key: 'uploads/raw/wistia-772p5wa3px/original.mp4',
    title: 'Common Objections & Criticisms',
  },
  testimonials: { key: 'uploads/raw/wistia-x5x30kiubw/original.mp4', title: 'Testimonials' },
};
