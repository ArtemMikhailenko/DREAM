import createNextIntlPlugin from "next-intl/plugin";
import { withPayload } from "@payloadcms/next/withPayload";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // the hosting build box reports dozens of CPUs; dozens of page-generation workers
    // (each with its own database pool) are more than it can actually carry
    cpus: 4,
  },
};

const config = withPayload(withNextIntl(nextConfig));

// Payload sends Accept-CH / Critical-CH: Sec-CH-Prefers-Color-Scheme on every path
// so its admin can pick a theme. Critical-CH makes Chrome throw away the first
// response and request the page again (~0.9 s lost on every first visit, Googlebot
// included), and the Vary splits the cache. Keep those three on /admin only, and add
// the basic security headers to the site.
const payloadHeaders = config.headers;
config.headers = async () => {
  const list = payloadHeaders ? await payloadHeaders() : [];
  const out = [];
  for (const rule of list) {
    const isClientHints = rule.source === "/:path*" && rule.headers?.some((h) => h.key === "Critical-CH");
    if (!isClientHints) { out.push(rule); continue; }
    out.push({ ...rule, source: "/admin/:path*" });
    const rest = rule.headers.filter((h) => !["Accept-CH", "Critical-CH", "Vary"].includes(h.key));
    if (rest.length) out.push({ ...rule, headers: rest });
  }
  out.push({
    source: "/:path*",
    headers: [
      { key: "Strict-Transport-Security", value: "max-age=31536000" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    ],
  });
  return out;
};

export default config;
