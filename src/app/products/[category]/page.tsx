import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import {
  COLLECTION_PAGES,
  getProductsByCollection,
  type CollectionRouteSlug,
} from "@/content/products";
import { buildRouteMetadata, SITE_URL } from "@/content/seo";
import { ProductCatalogBrowser } from "@/components/ProductCatalogBrowser";

const VALID_SLUGS: CollectionRouteSlug[] = [
  "pickles",
  "handmade-papad",
  "spices-masalas",
  "other-specialities",
];

export function generateStaticParams() {
  return VALID_SLUGS.map((category) => ({ category }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  if (!VALID_SLUGS.includes(category as CollectionRouteSlug)) {
    return buildRouteMetadata("/products");
  }
  return buildRouteMetadata(`/products/${category}`);
}

export default async function CollectionDetailPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  if (!VALID_SLUGS.includes(category as CollectionRouteSlug)) {
    notFound();
  }

  const slug = category as CollectionRouteSlug;
  const spec = COLLECTION_PAGES[slug];
  const items = getProductsByCollection(slug);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Products", item: `${SITE_URL}/products` },
      {
        "@type": "ListItem",
        position: 3,
        name: spec.title,
        item: `${SITE_URL}/products/${slug}`,
      },
    ],
  };

  return (
    <div className="bg-[#FFF1D6]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero Header with Breadcrumbs */}
      <section className="retro-lattice border-b-2 border-[#351912] bg-[#B52218] px-4 py-12 text-[#FFF1D6] sm:px-6 sm:py-18">
        <div className="mx-auto max-w-[1260px]">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-bold">
            <Link href="/" className="hover:text-[#F5B51B]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#F5B51B]" />
            <Link href="/products" className="hover:text-[#F5B51B]">
              Products
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#F5B51B]" />
            <span className="text-[#F5B51B]">{spec.title}</span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="retro-shadow-sm inline-block -rotate-1 border-2 border-[#351912] bg-[#F5B51B] px-3.5 py-1 text-xs font-extrabold tracking-widest text-[#351912] uppercase">
                {spec.sticker}
              </span>
              <h1 className="font-display mt-5 text-4xl leading-[1.05] font-bold sm:text-6xl">
                {spec.headline}
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[#FFF1D6]/90 sm:text-lg">
                {spec.lead}
              </p>

              <div className="mt-7 flex flex-wrap gap-4">
                <Link
                  href={`/contact?category=${encodeURIComponent(spec.title)}`}
                  className="retro-shadow inline-flex min-h-12 items-center gap-2 border-2 border-[#351912] bg-[#F5B51B] px-6 py-3 text-sm font-extrabold text-[#351912]"
                >
                  <span>{spec.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/products"
                  className="inline-flex min-h-12 items-center border-b-2 border-[#FFF1D6] px-2 text-sm font-bold text-[#FFF1D6] hover:text-[#F5B51B]"
                >
                  All Collections
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="retro-shadow border-2 border-[#351912] bg-[#E36C27] p-3">
                <div className="aspect-[4/3] w-full overflow-hidden border border-[#351912] bg-[#FFF1D6]">
                  <Image
                    src={spec.heroImage}
                    alt={spec.heroImageAlt}
                    width={960}
                    height={720}
                    priority
                    className="block h-full w-full object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Secondary Copy + Category Browser */}
      <section className="mx-auto max-w-[1260px] px-4 py-14 sm:px-6 sm:py-20">
        <div className="mb-10 max-w-3xl">
          <h2 className="font-display text-3xl font-bold text-[#351912] sm:text-4xl">
            {spec.secondaryHeading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#573228]">
            {spec.secondaryBody}
          </p>
          {spec.catalogueNote ? (
            <p className="mt-3 border-l-4 border-[#B52218] bg-white px-4 py-2.5 text-xs font-semibold text-[#573228]">
              {spec.catalogueNote}
            </p>
          ) : null}
        </div>

        <ProductCatalogBrowser
          items={items}
          categoryTitle={spec.title}
          showCategoryFilter={spec.includedCategories.length > 1}
        />

        {/* Related Categories Links */}
        <div className="mt-14 border-t-2 border-[#351912]/20 pt-8">
          <p className="text-xs font-extrabold tracking-widest text-[#B52218] uppercase">
            Explore Other Collections
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            {VALID_SLUGS.filter((s) => s !== slug).map((otherSlug) => (
              <Link
                key={otherSlug}
                href={`/products/${otherSlug}`}
                className="retro-shadow-sm inline-flex min-h-11 items-center gap-1.5 border-2 border-[#351912] bg-white px-4 py-2 text-xs font-extrabold text-[#351912] hover:bg-[#F5B51B]"
              >
                <span>{COLLECTION_PAGES[otherSlug].title}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
