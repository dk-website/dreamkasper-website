// Routing and security headers for the static Upwork OAuth handoff page (public/upwork/).
// Plain CommonJS so next.config.ts and tests/upwork-callback.test.cjs read the same values.

/** @type {import("next/dist/lib/load-custom-routes").Rewrite[]} */
const rewrites = [
  { source: "/upwork/callback", destination: "/upwork/callback.html" },
  { source: "/upwork/callback/:path*", destination: "/upwork/callback.html" },
];

/** @type {import("next/dist/lib/load-custom-routes").Header[]} */
const headers = [
  {
    source: "/upwork/:path*",
    headers: [
      { key: "Cache-Control", value: "no-store, max-age=0" },
      { key: "Referrer-Policy", value: "no-referrer" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
      {
        key: "Content-Security-Policy",
        value:
          "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'; connect-src 'none'",
      },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    ],
  },
];

module.exports = { rewrites, headers };
