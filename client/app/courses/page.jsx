import Link from "next/link";
import { fetchCourses } from "@/lib/publicData";
import StagesExplorer from "@/components/StagesExplorer";
import PhotoBanner from "@/components/blocks/PhotoBanner";
import { PUBLIC_VIDEOS } from "@/lib/server/publicVideos";

const STAGE_POSTERS = Object.fromEntries(
  Object.entries(PUBLIC_VIDEOS).map(([name, video]) => [name, video.poster]),
);

/** The flagship course, shown on its own at the top of the page. */
const FEATURED_SLUG =
  "get-unstuck-in-life-the-7-stage-21-step-program-guide-for-your-life";

export const revalidate = 300;

export const metadata = {
  title: "Courses",
  description: "Every course available, with what you get in each one.",
};

export default async function CoursesPage() {
  const courses = await fetchCourses();
  const featured = courses.find((course) => course.slug === FEATURED_SLUG);
  const others = courses.filter((course) => course !== featured);

  return (
    <>
      <main className="max-w-6xl mx-auto px-4 py-14">
        <h1 className="text-4xl font-extrabold text-[#161E2A] mb-2">Courses</h1>
        <p className="text-gray-500 mb-10">
          Buy a course outright, or unlock several at once with a membership.
        </p>

        {courses.length === 0 ? (
          <div className="bg-gray-50 border rounded-2xl p-16 text-center">
            <p className="text-gray-400">
              No courses have been published yet — check back soon.
            </p>
          </div>
        ) : featured ? (
          <div className="max-w-xl mx-auto">
            <CourseCard course={featured} />
          </div>
        ) : (
          <CourseGrid courses={others} />
        )}
      </main>

      {/* Under the featured course: the Deeper Dive video and the 7 stage intros. */}
      <StagesExplorer posters={STAGE_POSTERS} />

      {/* The other courses close out the page, just above the footer. */}
      {featured && others.length > 0 && (
        <PhotoBanner src="/mirror/banners/peak.jpg" alt="A snow-covered mountain peak" />
      )}
      {featured && others.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 py-10 md:py-14">
          <h2 className="text-3xl font-extrabold text-[#161E2A] text-center mb-8">
            See our additional courses below
          </h2>
          <CourseGrid courses={others} />
        </section>
      )}
    </>
  );
}

function CourseGrid({ courses }) {
  return (
    // Flex rather than grid, so a short row (two courses) sits in the middle.
    <div className="flex flex-wrap justify-center gap-6">
      {courses.map((course) => (
        <div key={course.id} className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] max-w-sm">
          <CourseCard course={course} />
        </div>
      ))}
    </div>
  );
}

function CourseCard({ course }) {
  return (
    <Link
      href={`/courses/${course.slug}`}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col h-full"
    >
      {course.thumbnailUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={course.thumbnailUrl}
          alt={course.title}
          className="w-full aspect-video object-cover"
        />
      ) : (
        <div className="w-full aspect-video bg-[#100566]/10 flex items-center justify-center text-[#100566]/30 text-5xl">
          ▶
        </div>
      )}

      <div className="p-5 flex-1 flex flex-col">
        <h2 className="font-semibold text-[#161E2A] group-hover:text-[#f53100] transition-colors">
          {course.title}
        </h2>
        <p className="text-sm text-gray-500 mt-1 line-clamp-3 flex-1">
          {course.shortDescription || course.description}
        </p>
        <div className="mt-4 flex items-center justify-between">
          <span className="font-bold text-[#100566]">
            ${Number(course.price).toFixed(2)}
          </span>
          <span className="text-xs text-gray-400">
            {course.videoCount} {course.videoCount === 1 ? "video" : "videos"}
          </span>
        </div>
      </div>
    </Link>
  );
}
