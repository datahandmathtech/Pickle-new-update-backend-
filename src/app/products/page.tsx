import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PAGE_COPY, SITE_COPY } from "@/content/siteCopy";
import { getPublicProducts } from "@/content/products";
import { buildRouteMetadata } from "@/content/seo";
import { CollectionCard } from "@/components/CollectionCard";
import { ProductCatalogBrowser } from "@/components/ProductCatalogBrowser";

export const metadata = buildRouteMetadata("/products");

export default function ProductsPage() {
  const c = PAGE_COPY.productsIndex;
  const sig = SITE_COPY.signatureCollection;
  const allPublicProducts = getPublicProducts();

  return (
    <div className="bg-[#FFF1D6]">
      {/* Page Hero */}
      <section className="retro-lattice border-b-2 border-[#351912] bg-[#B52218] px-4 py-14 text-[#FFF1D6] sm:px-6 sm:py-20">
        <div className="mx-auto max-w-[1260px]">
          <span className="retro-shadow-sm inline-block -rotate-1 border-2 border-[#351912] bg-[#F5B51B] px-3.5 py-1 text-xs font-extrabold tracking-widest text-[#351912] uppercase">
            {c.eyebrow}
          </span>
          <h1 className="font-display mt-5 max-w-3xl text-4xl leading-[1.05] font-bold sm:text-6xl">
            {c.title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#FFF1D6]/90 sm:text-lg">
            {c.lead}
          </p>
        </div>
      </section>

      {/* Flagship 3 Collection Cards + Other Specialities Card */}
      <section className="mx-auto max-w-[1260px] px-4 py-16 sm:px-6">
        <h2 className="font-display text-3xl font-bold text-[#351912] sm:text-4xl">
          Our Signature Collections
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {sig.cards.map((card) => (
            <CollectionCard key={card.number} {...card} />
          ))}
          <CollectionCard
            number="04"
            sticker="MEWAR TABLE FAVOURITES"
            title="Other Specialities"
            description="Chutneys, Murabba, Khakhra, Mukhwas & Candies, Sharbat and Rajasthani specialities."
            href="/products/other-specialities"
            ctaLabel="Request Full Catalogue"
            image="/images/retro-table-hospitality.webp"
            imageAlt="Boutique Indian hospitality dining table with pickles, murabba, khakhra and rose sharbat"
          />
        </div>

        {/* Beyond the Usual */}
        <div className="retro-shadow mt-14 flex flex-col justify-between gap-6 border-2 border-[#351912] bg-white p-6 sm:p-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-[#351912] sm:text-3xl">
              {c.beyondHeading}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#573228] sm:text-base">
              {c.beyondBody}
            </p>
          </div>

          <Link
            href="/contact"
            className="retro-shadow inline-flex min-h-12 shrink-0 items-center gap-2 border-2 border-[#351912] bg-[#F5B51B] px-6 py-3 text-sm font-extrabold text-[#351912]"
          >
            <span>Request Complete Hotel Supply Catalogue</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Full Searchable Catalogue Browser across all 86 named entries */}
      <section
        id="register"
        className="border-t-2 border-[#351912] bg-[#FFF1D6] px-4 py-16 sm:px-6 sm:py-20"
      >
        <div className="mx-auto max-w-[1260px]">
          <div className="mb-8">
            <span className="text-xs font-extrabold tracking-[0.2em] text-[#B52218] uppercase">
              COMPLETE PRODUCT REGISTER
            </span>
            <h2 className="font-display mt-2 text-3xl font-bold text-[#351912] sm:text-4xl">
              Explore All 9 Categories ({allPublicProducts.length} Named Varieties)
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#573228]">
              Select any item below to prefill your hospitality supply enquiry. Seasonal availability,
              pack sizes and commercial terms are confirmed individually.
            </p>
          </div>

          <ProductCatalogBrowser
            items={allPublicProducts}
            categoryTitle="All Collections"
            showCategoryFilter
          />
        </div>
      </section>
    </div>
  );
}
