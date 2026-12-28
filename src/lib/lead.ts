import { createHash } from "crypto";

export type WhatsappConsent = {
  /** Exact consent wording the user saw when opting in. */
  text: string;
  /** Client timestamp when the box was submitted (ISO). */
  at: string;
  /** Page/URL where consent was collected. */
  page?: string;
};

export type LeadPayload = {
  eventId: string;
  name: string;
  phone: string;
  email: string;
  city?: string;
  business?: string;
  service?: string;
  serviceSlug?: string;
  page?: string;
  utm?: Record<string, string>;
  /** Standalone WhatsApp opt-in (Meta). Optional — never a condition of the lead. */
  whatsappOptIn?: boolean;
  whatsappConsent?: WhatsappConsent;
};

type RequestContext = {
  ip?: string;
  userAgent?: string;
  cookies: Record<string, string>;
};

const processedEvents = new Map<string, number>();
const dedupeWindowMs = 1000 * 60 * 60 * 6;

export function isDuplicateEvent(eventId: string) {
  const now = Date.now();

  for (const [key, timestamp] of processedEvents) {
    if (now - timestamp > dedupeWindowMs) {
      processedEvents.delete(key);
    }
  }

  if (processedEvents.has(eventId)) {
    return true;
  }

  processedEvents.set(eventId, now);
  return false;
}

/**
 * The quote form marks name, phone, email, business field and service as required.
 * City is optional and the WhatsApp opt-in must never gate a submission.
 */
export function validateLead(payload: Partial<LeadPayload>) {
  // Every value must be a string of sane length: the payload goes to the CRM, the
  // database and Meta, so an object, an array or a megabyte of text is refused here.
  const str = (v: unknown, max: number, required = false) =>
    v === undefined || v === null || v === "" ? !required : typeof v === "string" && v.length <= max;
  if (!payload || typeof payload !== "object") return false;
  if (
    !str(payload.eventId, 100, true) || !str(payload.name, 120, true) || !str(payload.phone, 40, true) ||
    !str(payload.email, 254, true) || !str(payload.business, 200, true) || !str(payload.service, 200, true) ||
    !str(payload.city, 120) || !str(payload.serviceSlug, 60) || !str(payload.page, 1000)
  ) return false;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email!)) return false;
  if ((payload.phone!.match(/\d/g) ?? []).length < 7) return false;
  if (payload.utm !== undefined) {
    if (!payload.utm || typeof payload.utm !== "object" || Array.isArray(payload.utm)) return false;
    const entries = Object.entries(payload.utm);
    if (entries.length > 10 || entries.some(([k, v]) => k.length > 40 || typeof v !== "string" || v.length > 300)) return false;
  }
  if (payload.whatsappOptIn !== undefined && typeof payload.whatsappOptIn !== "boolean") return false;
  if (payload.whatsappConsent !== undefined) {
    const c = payload.whatsappConsent;
    if (!c || typeof c !== "object" || !str(c.text, 2000) || !str(c.at, 40) || !str(c.page, 1000)) return false;
  }
  return true;
}

// Brake for scripted spam: every fake lead would land in the CRM and be reported
// to Meta as a real Lead, teaching the ad algorithm the wrong audience.
const leadHits = new Map<string, number[]>();
export function leadRateOk(ip: string): boolean {
  const now = Date.now();
  const recent = (leadHits.get(ip) ?? []).filter((t) => now - t < 60 * 60 * 1000);
  recent.push(now);
  leadHits.set(ip, recent);
  if (leadHits.size > 10000) leadHits.clear();
  const lastTen = recent.filter((t) => now - t < 10 * 60 * 1000).length;
  return lastTen <= 5 && recent.length <= 15;
}

/**
 * Kidmatech CRM (crm.kidmatech.com). Its site.js snippet would read every <form>
 * submit in the browser, before our validation and without ad-blocker safety, so
 * instead the server sends each validated lead to the same endpoint the snippet
 * uses: one lead, once, with UTM tags, page and language.
 */
const KIDMATECH_LEAD_URL =
  process.env.CRM_SITE_LEAD_URL ?? "https://crm.kidmatech.com/api/public/site/vu9knjusbwfppyrd8q0b3bwf/lead";

export async function forwardLeadToKidmatech(payload: LeadPayload) {
  const fields: Record<string, string> = {
    name: payload.name,
    phone: payload.phone,
    email: payload.email,
  };
  if (payload.city) fields.city = payload.city;
  if (payload.business) fields.business = payload.business;
  if (payload.service) fields.service = payload.service;
  // Spanish and Arabic requests arrive with the service in that language; the CRM team
  // reads Russian/Hebrew, so each lead also carries the service in Russian.
  const RU: Record<string, string> = {
    "smm": "Ведение соцсетей (SMM)", "targeted-advertising": "Таргетированная реклама (Facebook/Instagram/TikTok)", "seo": "SEO",
    "google-ads": "Google Ads", "photo-video": "Фото и видео", "marketing-strategy": "Маркетинговая стратегия и воронка",
    "website-development": "Разработка сайта", "automation": "Автоматизация и чат-боты", "geo-ai-seo": "GEO / ИИ-поиск",
  };
  if (payload.serviceSlug && RU[payload.serviceSlug]) fields.service_ru = RU[payload.serviceSlug];
  fields.whatsapp_opt_in = payload.whatsappOptIn ? "yes" : "no";
  for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"]) {
    const v = payload.utm?.[k];
    if (v) fields[k] = v;
  }
  let lang = "en";
  try {
    const seg = new URL(payload.page ?? "").pathname.split("/")[1];
    lang = ({ ru: "ru", heb: "he", es: "es", ar: "ar" } as Record<string, string>)[seg] ?? "en";
  } catch { /* no page */ }
  fields.language = lang;
  fields.language_name = ({ en: "English", ru: "Русский", he: "עברית", es: "Español", ar: "العربية" } as Record<string, string>)[lang];
  fields.lead_id = payload.eventId;

  const response = await fetch(KIDMATECH_LEAD_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain" },
    body: JSON.stringify({ fields, page: payload.page ?? "https://dreamchaseprod.com", title: "DC Production — заявка с сайта" }),
  });
  if (!response.ok) throw new Error(`Kidmatech CRM request failed: ${response.status}`);
  return { skipped: false };
}

export async function forwardLeadToCrm(payload: LeadPayload) {
  const webhookUrl = process.env.CRM_WEBHOOK_URL;

  if (!webhookUrl) {
    return { skipped: true };
  }

  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(process.env.CRM_WEBHOOK_TOKEN
        ? { Authorization: `Bearer ${process.env.CRM_WEBHOOK_TOKEN}` }
        : {}),
    },
    body: JSON.stringify({
      source: "dcprod-website",
      lead: payload,
    }),
  });

  if (!response.ok) {
    throw new Error(`CRM request failed: ${response.status}`);
  }

  return { skipped: false };
}

export async function sendMetaConversionsApi(
  payload: LeadPayload,
  context: RequestContext,
) {
  const pixelId = process.env.META_PIXEL_ID ?? process.env.NEXT_PUBLIC_META_PIXEL_ID;
  const accessToken = process.env.META_ACCESS_TOKEN;

  if (!pixelId || !accessToken) {
    return { skipped: true };
  }

  const response = await fetch(
    `https://graph.facebook.com/v20.0/${pixelId}/events?access_token=${accessToken}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        data: [
          {
            event_name: "Lead",
            event_time: Math.floor(Date.now() / 1000),
            event_id: payload.eventId,
            action_source: "website",
            event_source_url: payload.page,
            user_data: {
              client_ip_address: context.ip,
              client_user_agent: context.userAgent,
              // Email is the strongest match signal Meta accepts and the form already
              // requires it — omitting it was costing us event match quality.
              em: hashValue(payload.email),
              // Meta matches phones only as digits with the country code (972…)
              ph: hashValue(normalizePhone(payload.phone)),
              country: hashValue("il"),
              fn: hashValue(payload.name.split(" ")[0]),
              fbp: context.cookies._fbp,
              fbc: context.cookies._fbc,
            },
            custom_data: {
              content_name: payload.service ?? "dc.production lead",
              value: 1,
              currency: "USD",
            },
          },
        ],
        ...(process.env.META_TEST_EVENT_CODE
          ? { test_event_code: process.env.META_TEST_EVENT_CODE }
          : {}),
      }),
    },
  );

  if (!response.ok) {
    throw new Error(`Meta CAPI request failed: ${response.status}`);
  }

  return { skipped: false };
}

/**
 * Persist a provable WhatsApp opt-in record (Meta may request it):
 * who, when, where, and the exact consent wording shown.
 * Always writes an audit log line; also POSTs to CONSENT_LOG_WEBHOOK_URL when set
 * (e.g. a Google Sheet / Zapier / DB endpoint) for durable storage.
 */
export async function logWhatsappConsent(
  payload: LeadPayload,
  context: RequestContext,
) {
  if (!payload.whatsappOptIn) {
    return { skipped: true as const };
  }

  const record = {
    type: "whatsapp_opt_in",
    eventId: payload.eventId,
    name: payload.name,
    phone: payload.phone,
    consentText: payload.whatsappConsent?.text ?? null,
    // Server timestamp is authoritative; client timestamp kept for reference.
    collectedAt: new Date().toISOString(),
    clientAt: payload.whatsappConsent?.at ?? null,
    source: payload.whatsappConsent?.page ?? payload.page ?? null,
    ip: context.ip ?? null,
    userAgent: context.userAgent ?? null,
  };

  // Audit trail (captured by the platform's log drain).
  console.info(`[whatsapp-consent] ${JSON.stringify(record)}`);

  const webhookUrl = process.env.CONSENT_LOG_WEBHOOK_URL;
  if (webhookUrl) {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.CONSENT_LOG_TOKEN
          ? { Authorization: `Bearer ${process.env.CONSENT_LOG_TOKEN}` }
          : {}),
      },
      body: JSON.stringify(record),
    });

    if (!response.ok) {
      throw new Error(`Consent log failed: ${response.status}`);
    }
  }

  return { skipped: false as const };
}

export function parseCookies(cookieHeader: string | null) {
  return Object.fromEntries(
    (cookieHeader ?? "")
      .split(";")
      .map((cookie) => cookie.trim())
      .filter(Boolean)
      .map((cookie) => {
        const [key, ...value] = cookie.split("=");
        const raw = value.join("=");
        try { return [key, decodeURIComponent(raw)]; } catch { return [key, raw]; } // a malformed cookie must not crash the lead
      }),
  );
}

function normalizePhone(phone?: string) {
  let d = (phone ?? "").replace(/\D/g, "");
  if (d.startsWith("00")) d = d.slice(2);
  if (d.startsWith("0")) d = "972" + d.slice(1);
  return d || undefined;
}

function hashValue(value?: string) {
  const normalized = value?.trim().toLowerCase();

  if (!normalized) {
    return undefined;
  }

  return createHash("sha256").update(normalized).digest("hex");
}