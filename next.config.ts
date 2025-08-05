// next.config.js
/** @type {import('next').NextConfig} */
// next.config.js
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.myanimelist.net',
      },
      {
        protocol: 'https',
        hostname: 'es.pinterest.com',
      },
      {
        protocol: 'https',
        hostname: 'i.pinimg.com', // Pinterest a veces sirve imágenes desde aquí
      },
    ],
  },
};

module.exports = nextConfig;


module.exports = nextConfig;
