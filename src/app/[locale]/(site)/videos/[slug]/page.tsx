import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { PageJsonLd } from "@/components/seo/json-ld";
import { BreakdownDetailView } from "@/features/videos/breakdown-detail";
import { VideoDetailView } from "@/features/videos/video-detail";
import { routing } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getSeoPage } from "@/registry/seo";
import { BREAKDOWN_ITEMS, findBreakdownById, findVideoById, VIDEO_ITEMS } from "@/registry/videos/library";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    [...VIDEO_ITEMS, ...BREAKDOWN_ITEMS].map((video) => ({ locale, slug: video.id }))
  );
}

interface DetailPageProps {
  readonly params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({ params }: DetailPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  return buildPageMetadata(getSeoPage(locale, ["videos", slug]));
}

export default async function VideoDetailPage({ params }: DetailPageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const breakdown = findBreakdownById(slug);
  if (breakdown) {
    return (
      <>
        <PageJsonLd page={getSeoPage(locale, ["videos", breakdown.id])} />
        <BreakdownDetailView entry={breakdown} locale={locale} />
      </>
    );
  }
  const video = findVideoById(slug);
  if (!video) {
    notFound();
  }

  return (
    <>
      <PageJsonLd page={getSeoPage(locale, ["videos", video.id])} />
      <VideoDetailView entry={video} locale={locale} />
    </>
  );
}
