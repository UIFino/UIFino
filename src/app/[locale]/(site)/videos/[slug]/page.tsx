import { Suspense } from "react";
import { notFound } from "next/navigation";
import { VideoDetailView } from "@/features/videos/video-detail";
import { findVideoById, VIDEO_ITEMS } from "@/registry/videos";

export function generateStaticParams() {
  return VIDEO_ITEMS.map((vid) => ({ slug: vid.id }));
}

export default async function VideoDetailPage({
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
      <VideoDetailView videoId={video.id} />
    </Suspense>
  );
}
