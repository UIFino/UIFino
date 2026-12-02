import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { PageBanner } from "@/components/patterns/page-banner";
import { PageJsonLd } from "@/components/seo/json-ld";
import { BlockGallery } from "@/features/blocks";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { blocksInCategory, findBlockCategory, listBlockCategoryGroups } from "@/registry/blocks";
import { getSeoPage } from "@/registry/seo";

export function generateStaticParams() {
  return listBlockCategoryGroups().map(({ category }) => ({ category: category.id }));
}

interface CategoryPageProps {
  readonly params: Promise<{ locale: string; category: string }>;
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { locale, category } = await params;
  return buildPageMetadata(getSeoPage(locale, ["components", category]));
}

export default async function ComponentsCategoryPage({ params }: CategoryPageProps) {
  const { locale, category: categoryId } = await params;
  setRequestLocale(locale);
  const category = findBlockCategory(categoryId);
  const blocks = blocksInCategory(categoryId).map((entry) => entry.meta);
  if (!category || blocks.length === 0) {
    notFound();
  }

  const tCommon = await getTranslations("common");
  const isZh = locale === "zh";

  return (
    <div>
      <PageJsonLd page={getSeoPage(locale, ["components", category.id])} />
      <PageBanner
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: tCommon("navComponents"), href: "/components" },
          { label: isZh ? category.title.zh : category.title.en }
        ]}
        title={isZh ? category.title.zh : category.title.en}
        description={isZh ? category.description.zh : category.description.en}
      />
      <div className="band-full">
        <section className="shell-wrap px-6 py-6">
          <BlockGallery blocks={blocks} />
        </section>
      </div>
    </div>
  );
}
