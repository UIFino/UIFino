import type { Metadata } from "next";
import { Suspense } from "react";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { PageJsonLd } from "@/components/seo/json-ld";
import { VideoDetailView } from "@/features/videos/video-detail";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getSeoPage } from "@/registry/seo";
import { findVideoById, VIDEO_ITEMS } from "@/registry/videos";

export function generateStaticParams() {
  return VIDEO_ITEMS.map((vid) => ({ slug: vid.id }));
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
  const video = findVideoById(slug);
  if (!video) {
    notFound();
  }

  return (
    <>
      <PageJsonLd page={getSeoPage(locale, ["videos", video.id])} />
      <Suspense fallback={null}>
        <VideoDetailView videoId={video.id} />
      </Suspense>
    </>
  );
}
