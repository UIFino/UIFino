import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { PageJsonLd } from "@/components/seo/json-ld";
import { HomeFeatureView } from "@/features/home";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getSeoPage } from "@/registry/seo";

interface HomePageProps {
  readonly params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: HomePageProps): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata(getSeoPage(locale, []));
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <PageJsonLd page={getSeoPage(locale, [])} />
      <HomeFeatureView />
    </>
  );
}
