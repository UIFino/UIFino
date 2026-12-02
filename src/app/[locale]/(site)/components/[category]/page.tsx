import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { PageBanner } from "@/components/patterns/page-banner";
import { PageJsonLd } from "@/components/seo/json-ld";
import { BlockGallery } from "@/features/blocks";
import { LibraryCategoryView } from "@/features/library/category";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { blocksInCategory } from "@/registry/blocks";
import { COMPONENT_CATEGORIES, findComponentCategoryById } from "@/registry/components";
import { getSeoPage } from "@/registry/seo";

export function generateStaticParams() {
  return COMPONENT_CATEGORIES.map((cat) => ({ category: cat.id }));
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
  const category = findComponentCategoryById(categoryId);
  if (!category) {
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
          { label: isZh ? category.nameZh : category.name }
        ]}
        title={isZh ? category.nameZh : category.name}
        description={isZh ? category.descZh : category.descEn}
      />
      <div className="band-full">
        <section className="shell-wrap py-6">
          <BlockGallery blocks={blocksInCategory(category.id).map((entry) => entry.meta)} />
        </section>
      </div>
      <LibraryCategoryView category={category} />
    </div>
  );
}
