/** @type {import('next').NextConfig} */
module.exports = {
  async redirects() {
    return [
      { source: "/about", destination: "/#about", permanent: true },
      { source: "/portfolio", destination: "/#work", permanent: true },
      { source: "/contact", destination: "/#hi", permanent: true },
    ];
  },
};
