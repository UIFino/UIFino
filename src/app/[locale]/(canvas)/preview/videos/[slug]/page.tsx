import { Suspense } from "react";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { VideoIsolatedPreview } from "@/features/videos/video-preview";
import { findVideoById, VIDEO_ITEMS } from "@/registry/videos";

export function generateStaticParams() {
  return VIDEO_ITEMS.map((vid) => ({ slug: vid.id }));
}

export default async function IsolatedVideoPreviewPage({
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
      <VideoIsolatedPreview slug={video.id} />
    </Suspense>
  );
}
