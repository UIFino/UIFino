import { Suspense } from "react";
import { notFound } from "next/navigation";
import { VideoFramelessPreview } from "@/features/videos/video-preview";
import { findVideoById, VIDEO_ITEMS } from "@/registry/videos";

export function generateStaticParams() {
  return VIDEO_ITEMS.map((vid) => ({ slug: vid.id }));
}

export default async function VideoFramelessPreviewPage({
  params
}: {
  readonly params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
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
