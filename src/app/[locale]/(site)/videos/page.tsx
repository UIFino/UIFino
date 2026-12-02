import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Suspense } from "react";
import { PageBanner } from "@/components/patterns/page-banner";
import { LoadingGridSkeleton } from "@/components/patterns/state-views";
import { PageJsonLd } from "@/components/seo/json-ld";
import { VideosListView } from "@/features/videos/video-list";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getSeoPage } from "@/registry/seo";
import { VIDEO_CARD_ITEMS } from "@/registry/videos";

interface ChannelPageProps {
  readonly params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: ChannelPageProps): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata(getSeoPage(locale, ["videos"]));
}

export default async function VideosIndexPage({ params }: ChannelPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("videos");
  const tCommon = await getTranslations("common");
  
  return (
    <div>
      <PageJsonLd page={getSeoPage(locale, ["videos"])} />
      <PageBanner
        breadcrumbs={[{ label: "Home", href: "/" }, { label: tCommon("navVideos") }]}
        title={t("bannerTitle")}
        description={t("bannerDesc")}
      />
      <Suspense fallback={<LoadingGridSkeleton count={3} />}>
        <VideosListView items={VIDEO_CARD_ITEMS} />
      </Suspense>
    </div>
  );
}
