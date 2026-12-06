/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [],
  },
  async redirects() {
    return [
      // The old Kajabi checkout link for Get Unstuck, still in ads and emails.
      // It now opens the course with checkout ready to go.
      {
        source: '/offers/L6MoToNx/:rest*',
        destination: '/courses/get-unstuck-in-life-the-7-stage-21-step-program-guide-for-your-life?buy=1',
        permanent: false,
      },
      {
        source: '/store',
        destination: '/courses',
        permanent: true,
      },
      // The self-discovery quiz ends on the old Kajabi course offerings page.
      {
        source: '/course-offerings-page/:rest*',
        destination: '/courses',
        permanent: false,
      },
    ];
  },
};

module.exports = nextConfig;
