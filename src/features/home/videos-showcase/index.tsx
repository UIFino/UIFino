import { getTranslations } from "next-intl/server";
import { Button } from "@/components/primitives/button";
import { VideoCard } from "@/features/videos/shared/video-card";
import { Link } from "@/i18n/navigation";
import { VIDEO_CARD_ITEMS } from "@/registry/videos";

const SHOWCASE_LIMIT = 6;

/** Only entries that ship a rendered film: breakdowns have nothing to play. */
const SHOWCASE_ITEMS = VIDEO_CARD_ITEMS.filter((v) => v.video !== undefined);

/** Published videos from the library, hover to play. Renders nothing until there is one. */
export async function HomeVideosShowcase() {
  if (SHOWCASE_ITEMS.length === 0) return null;
  const t = await getTranslations("home");
  const items = SHOWCASE_ITEMS.slice(0, SHOWCASE_LIMIT);

  return (
    <>
      <div className="band-full">
        <section className="shell-wrap">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline px-6 py-[18px]">
            <h2 className="heading-section">{t("homeVideosTitle")}</h2>
            <Link href="/videos">
              <Button variant="hairline">{t("homeVideosAll")}</Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-x-6 gap-y-9 px-5 py-7 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
            {items.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </section>
      </div>
      <div className="wireframe-spacer">
        <div className="wireframe-spacer-inner" />
      </div>
    </>
  );
}
