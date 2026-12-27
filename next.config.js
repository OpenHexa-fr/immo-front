/** @type {import('next').NextConfig} */
const nextConfig = {
  // Image de prod bien plus légère (pas tout node_modules) et démarrage par
  // `node server.js` au lieu du CLI `next start` — réduit le cold start
  // (hébergement scale-to-zero). Voir Dockerfile.
  output: "standalone",
  // Un seul nom public par application : pas de CORS, ni d'adresse du backend
  // figée dans le code envoyé au navigateur. La destination est lue au build.
  async rewrites() {
    const api = process.env.INTERNAL_API_URL ?? "http://localhost:8000";
    return [{ source: "/api/v1/:path*", destination: `${api}/api/v1/:path*` }];
  },
};

module.exports = nextConfig;
