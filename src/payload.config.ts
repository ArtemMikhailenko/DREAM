import path from "path";
import { fileURLToPath } from "url";
import { buildConfig } from "payload";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { en } from "@payloadcms/translations/languages/en";
import { ru } from "@payloadcms/translations/languages/ru";
import sharp from "sharp";

import { Users } from "./collections/Users";
import { Media } from "./collections/Media";
import { Leads } from "./collections/Leads";
import { Services } from "./collections/Services";
import { Cases } from "./collections/Cases";
import { Testimonials } from "./collections/Testimonials";
import { Home } from "./globals/Home";
import { About } from "./globals/About";
import { Nav } from "./globals/Nav";
import { Showreel } from "./globals/Showreel";
import { LeadForm } from "./globals/LeadForm";
import { Footer } from "./globals/Footer";
import { ServicesIndex } from "./globals/ServicesIndex";
import { PortfolioPage } from "./globals/PortfolioPage";
import { TestimonialsPage } from "./globals/TestimonialsPage";

const dirname = path.dirname(fileURLToPath(import.meta.url));

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  // Keep Payload's REST API off /api — the site already owns /api/lead.
  routes: { admin: "/admin", api: "/payload-api" },
  admin: {
    user: Users.slug,
    theme: "dark",
    // Local convenience only: set PAYLOAD_AUTOLOGIN_EMAIL in .env to skip the login
    // screen while working on the admin. Never enabled outside development, and the
    // variable is absent in production, so this cannot weaken the live panel.
    autoLogin:
      process.env.NODE_ENV === "development" && process.env.PAYLOAD_AUTOLOGIN_EMAIL
        ? { email: process.env.PAYLOAD_AUTOLOGIN_EMAIL }
        : false,
    meta: {
      titleSuffix: " — dc.production",
      description: "Панель управления сайтом dc.production",
    },
    components: {
      graphics: {
        Logo: "@/admin/Brand#Logo",
        Icon: "@/admin/Brand#Icon",
      },
      // Branded landing above Payload's default card grid.
      beforeDashboard: ["@/admin/Dashboard#Dashboard"],
      // Fills the empty stretch of the header with the link editors want most.
      actions: ["@/admin/HeaderActions#HeaderActions"],
    },
  },
  // The site ships en (root), /ru and /he (RTL) — mirror that here so every
  // editable field can be translated per locale from one place.
  localization: {
    locales: [
      { label: "English", code: "en" },
      { label: "Русский", code: "ru" },
      { label: "עברית", code: "he", rtl: true },
    ],
    defaultLocale: "en",
    fallback: true,
  },
  collections: [Services, Cases, Testimonials, Media, Leads, Users],
  globals: [Home, Showreel, ServicesIndex, PortfolioPage, TestimonialsPage, About, Nav, LeadForm, Footer],
  // Uploaded files: Vercel Blob in production (files must survive redeploys), local
  // disk in development. The plugin only switches on when its token is present, so
  // `npm run dev` without one keeps writing to public/uploads exactly as before.
  plugins: process.env.BLOB_READ_WRITE_TOKEN
    ? [
        vercelBlobStorage({
          // Serve straight from the Blob CDN instead of streaming through a Next
          // function on every image request — these are public website images.
          collections: { media: { disablePayloadAccessControl: true } },
          token: process.env.BLOB_READ_WRITE_TOKEN,
        }),
      ]
    : [],
  editor: lexicalEditor(),
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URI || "" },
  }),
  secret: process.env.PAYLOAD_SECRET || "",
  // The production database is not auto-migrated (Payload only pushes schema in dev).
  // Payload 3.97 reads users.reset_password_requested_at on every login, so add it
  // (and the lookup indexes 3.97 expects) idempotently at start-up.
  onInit: async (payload) => {
    const db = payload.db as unknown as { pool?: { query: (sql: string) => Promise<unknown> } };
    if (!db.pool) return;
    const tables = ["about_locales", "cases_locales", "footer_locales", "home_locales", "lead_form_locales", "media_locales", "nav_locales", "portfolio_page_locales", "services_index_locales", "services_locales", "showreel_locales", "testimonials_locales", "testimonials_page_locales", "_cases_v_locales", "_nav_v_locales", "_services_v_locales", "_testimonials_v_locales"];
    try {
      await db.pool.query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS reset_password_requested_at timestamp(3) with time zone`);
      for (const t of tables) {
        await db.pool.query(`DO $$ BEGIN IF to_regclass('public.${t}') IS NOT NULL THEN CREATE INDEX IF NOT EXISTS ${t}_parent_id_idx ON public.${t} USING btree (_parent_id); END IF; END $$`);
      }
    } catch (err) {
      payload.logger.error({ err }, "schema top-up failed");
    }
  },
  sharp,
  typescript: { outputFile: path.resolve(dirname, "payload-types.ts") },
  // Admin UI language (separate from the site's content locales above).
  i18n: { supportedLanguages: { ru, en }, fallbackLanguage: "ru" },
});
