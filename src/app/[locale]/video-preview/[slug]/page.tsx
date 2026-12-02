import type { Metadata } from "next";
import { Suspense } from "react";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { VideoFramelessPreview } from "@/features/videos/video-preview";
import { NOINDEX_METADATA } from "@/lib/seo/metadata";
import { findVideoById, VIDEO_ITEMS } from "@/registry/videos";

/** Bare preview canvas embedded by the detail page; never indexed on its own. */
export const metadata: Metadata = NOINDEX_METADATA;

export function generateStaticParams() {
  return VIDEO_ITEMS.map((vid) => ({ slug: vid.id }));
}

export default async function VideoFramelessPreviewPage({
  params
}: {
  readonly params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const video = findVideoById(slug);
  if (!video) {
    notFound();
  }

  return (
    <Suspense fallback={null}>
      <VideoFramelessPreview slug={video.id} />
    </Suspense>
  );
}
