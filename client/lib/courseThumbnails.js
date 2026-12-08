/**
 * Thumbnails recovered from the old Kajabi store, used until one is set for the
 * course in Admin → Courses. A thumbnail saved in the admin always wins.
 */
const KAJABI_THUMBNAILS = {
  'get-unstuck-in-life-the-7-stage-21-step-program-guide-for-your-life':
    '/mirror/course-get-unstuck.png',
  'a-daily-life-advice-guidance-travel-vlog-for-your-year': '/mirror/course-vlog-map.jpg',
  'escaping-the-christian-bubble-a-yearly-dating-devotional-for-singles': '/mirror/course-bubble-hikers.jpg',
};

export function withThumbnail(course) {
  if (!course || course.thumbnailUrl) return course;
  return { ...course, thumbnailUrl: KAJABI_THUMBNAILS[course.slug] ?? null };
}
