import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { alternates, social } from "@/i18n/paths";
import type { Locale } from "@/i18n/routing";
import { ServicePage } from "@/components/ServicePage";
import { serviceSeo } from "@/lib/service-seo";

const NS = "Services.targeted-advertising";
const SLUG = "/services/targeted-advertising";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: `${NS}.meta` });
  // search-tuned title/description where we have them (lib/service-seo.ts), else the CMS ones
  const seo = serviceSeo(SLUG.split("/").pop() ?? "", locale);
  const title = seo?.title ?? t("title");
  const description = seo?.description ?? t("description");
  return {
    title: { absolute: title },
    description,
    alternates: alternates(locale as Locale, SLUG),
    ...social(locale as Locale, SLUG, title, description),
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <ServicePage namespace={NS} />;
}
