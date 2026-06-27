/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      {
        source: "/resume.pdf",
        headers: [
          {
            key: "Content-Type",
            value: "application/pdf",
          },
          {
            key: "Content-Disposition",
            value: 'inline; filename="Subhasish_Rath_Resume.pdf"',
          },
        ],
      },
      {
        source: "/cover-letter.pdf",
        headers: [
          {
            key: "Content-Type",
            value: "application/pdf",
          },
          {
            key: "Content-Disposition",
            value: 'inline; filename="Subhasish_Rath_Cover_Letter.pdf"',
          },
        ],
      },
    ];
  },
};

export default nextConfig;