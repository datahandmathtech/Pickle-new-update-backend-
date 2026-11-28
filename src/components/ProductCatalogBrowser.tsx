"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Search, ArrowUpRight } from "lucide-react";
import { CATEGORIES, type CategoryKey, type ProductSku } from "@/content/products";
import { trackEvent } from "@/lib/analytics";

interface ProductCatalogBrowserProps {
  items: ProductSku[];
  categoryTitle: string;
  showCategoryFilter?: boolean;
}

export function ProductCatalogBrowser({
  items,
  categoryTitle,
  showCategoryFilter = false,
}: ProductCatalogBrowserProps) {
  const pathname = usePathname();
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<"all" | "published" | "seasonal">("all");
  const [selectedSku, setSelectedSku] = useState<ProductSku | null>(null);

  useEffect(() => {
    trackEvent("view_product_category", {
      item_category: categoryTitle,
    });
  }, [categoryTitle]);

  useEffect(() => {
    if (!showCategoryFilter) return;
    const syncFromUrl = () => {
      const param = new URLSearchParams(window.location.search).get("category");
      if (param && CATEGORIES.some((c) => c.key === param)) {
        setSelectedCategory(param);
      } else {
        setSelectedCategory("all");
      }
    };
    syncFromUrl();
    window.addEventListener("popstate", syncFromUrl);
    return () => window.removeEventListener("popstate", syncFromUrl);
  }, [showCategoryFilter, pathname]);

  const categoryMeta = useMemo(() => {
    const map = new Map<CategoryKey, { title: string; image: string }>();
    for (const c of CATEGORIES) {
      map.set(c.key, { title: c.title, image: c.heroImage });
    }
    return map;
  }, []);

  const availableCategories = useMemo(() => {
    const keys = Array.from(new Set(items.map((item) => item.categoryKey)));
    return keys.map((key) => ({
      key,
      label: categoryMeta.get(key)?.title || key,
      image: categoryMeta.get(key)?.image || "/images/studio-barni-stoneware.webp",
    }));
  }, [items, categoryMeta]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (selectedCategory !== "all" && item.categoryKey !== selectedCategory) return false;
      if (statusFilter !== "all" && item.status !== statusFilter) return false;
      if (q && !item.displayName.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [items, query, selectedCategory, statusFilter]);

  const handleSelectItem = (item: ProductSku) => {
    setSelectedSku(item);
    trackEvent("select_product", {
      item_id: item.slug,
      item_category: categoryMeta.get(item.categoryKey)?.title || item.categoryKey,
    });
  };

  return (
    <div>
      {/* Visual Category Filter Cards */}
      {showCategoryFilter && availableCategories.length > 1 ? (
        <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`flex min-h-14 cursor-pointer items-center justify-center border-2 px-3 py-2 text-center text-xs font-extrabold uppercase transition-all ${
              selectedCategory === "all"
                ? "retro-shadow-sm border-[#351912] bg-[#F5B51B] text-[#351912]"
                : "border-[#351912] bg-white text-[#351912] hover:bg-[#FFF1D6]"
            }`}
          >
            All Categories ({items.length})
          </button>

          {availableCategories.map((cat) => {
            const active = selectedCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => setSelectedCategory(cat.key)}
                className={`flex cursor-pointer items-center gap-2.5 border-2 p-2 text-left transition-all ${
                  active
                    ? "retro-shadow-sm border-[#351912] bg-[#B52218] text-[#FFF1D6]"
                    : "border-[#351912] bg-white text-[#351912] hover:bg-[#FFF1D6]"
                }`}
              >
                <div className="h-10 w-12 shrink-0 overflow-hidden border border-[#351912] bg-[#FFF1D6]">
                  <Image
                    src={cat.image}
                    alt={cat.label}
                    width={96}
                    height={72}
                    loading="eager"
                    className="block h-full w-full object-cover object-center"
                  />
                </div>
                <span className="text-[11px] leading-tight font-extrabold uppercase">
                  {cat.label}
                </span>
              </button>
            );
          })}
        </div>
      ) : null}

      {/* Search & Availability Filter Bar */}
      <div className="mb-8 flex flex-col gap-4 border-2 border-[#351912] bg-white p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#B52218]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search variety (e.g. Keri Besan Gatta, Moong Papad, Hing)..."
            aria-label="Search listed varieties"
            className="min-h-11 w-full border-2 border-[#351912]/40 bg-[#FFF1D6]/40 py-2 pr-4 pl-10 text-sm text-[#351912] focus:border-[#351912]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {showCategoryFilter && availableCategories.length > 1 ? (
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              aria-label="Filter by category"
              className="min-h-11 border-2 border-[#351912] bg-[#FFF1D6] px-3 py-2 text-xs font-bold text-[#351912]"
            >
              <option value="all">All Categories ({items.length})</option>
              {availableCategories.map((cat) => (
                <option key={cat.key} value={cat.key}>
                  {cat.label}
                </option>
              ))}
            </select>
          ) : null}

          <div className="flex border-2 border-[#351912] bg-[#FFF1D6]">
            {(["all", "published", "seasonal"] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`min-h-11 cursor-pointer px-3 text-xs font-extrabold uppercase transition-colors ${
                  statusFilter === st
                    ? "bg-[#351912] text-[#F5B51B]"
                    : "text-[#351912] hover:bg-[#F5B51B]/40"
                }`}
              >
                {st === "all" ? "All" : st === "published" ? "Regular" : "Seasonal"}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="mb-4 text-xs font-bold tracking-wider text-[#6B4338] uppercase">
        Showing {filtered.length} named {filtered.length === 1 ? "entry" : "entries"}
      </p>

      {/* Product Items Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => {
          const isSelected = selectedSku?.id === item.id;
          const meta = categoryMeta.get(item.categoryKey);
          const catTitle = meta?.title || item.categoryKey;
          const catImage = meta?.image || "/images/studio-barni-stoneware.webp";

          return (
            <div
              key={item.id}
              className={`flex flex-col justify-between border-2 p-5 transition-colors ${
                isSelected
                  ? "retro-shadow border-[#351912] bg-[#F5B51B]/25"
                  : "border-[#351912] bg-white hover:bg-[#FFF1D6]/45"
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="h-11 w-14 shrink-0 overflow-hidden border border-[#351912] bg-[#FFF1D6]">
                      <Image
                        src={catImage}
                        alt={catTitle}
                        width={112}
                        height={84}
                        loading="eager"
                        className="block h-full w-full object-cover object-center"
                      />
                    </div>
                    <span className="text-[10px] leading-tight font-extrabold tracking-widest text-[#B52218] uppercase">
                      {catTitle}
                    </span>
                  </div>

                  {item.status === "seasonal" ? (
                    <span className="shrink-0 border border-[#351912] bg-[#F5B51B] px-2 py-0.5 text-[10px] font-extrabold tracking-wider text-[#351912] uppercase">
                      Seasonal
                    </span>
                  ) : null}
                </div>

                <h3 className="font-display mt-3 text-xl font-bold text-[#351912]">
                  {item.displayName}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#573228]">
                  {item.shortDescription}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#351912]/15 pt-3">
                <button
                  type="button"
                  onClick={() => handleSelectItem(item)}
                  className="min-h-10 cursor-pointer text-xs font-extrabold text-[#351912] underline hover:text-[#B52218]"
                >
                  {isSelected ? "Selected" : "View Spec Note"}
                </button>

                <Link
                  href={`/contact?category=${encodeURIComponent(
                    catTitle === "Pickles" ? "Heritage Pickles" : catTitle
                  )}&sku=${encodeURIComponent(item.displayName)}`}
                  onClick={() =>
                    trackEvent("request_catalogue", {
                      origin_page: `sku_${item.slug}`,
                    })
                  }
                  className="inline-flex min-h-10 items-center gap-1 border-2 border-[#351912] bg-[#F5B51B] px-3 py-1.5 text-[11px] font-extrabold text-[#351912] uppercase hover:bg-[#E36C27] hover:text-white"
                >
                  <span>Enquire</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Item Specification Note */}
      {selectedSku ? (
        <div
          role="region"
          aria-label="Selected SKU specification note"
          className="retro-shadow mt-8 border-2 border-[#351912] bg-[#FFF1D6] p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-xs font-extrabold tracking-widest text-[#B52218] uppercase">
                Procurement Specification Note
              </span>
              <h4 className="font-display mt-1 text-2xl font-bold text-[#351912]">
                {selectedSku.displayName}
              </h4>
            </div>
            <button
              type="button"
              onClick={() => setSelectedSku(null)}
              className="min-h-10 cursor-pointer border-2 border-[#351912] bg-white px-3 py-1 text-xs font-bold text-[#351912]"
            >
              Close
            </button>
          </div>
          <p className="mt-2 text-sm text-[#573228]">
            {selectedSku.supplyAvailability}. Verified ingredient lists, available hospitality pack
            sizes, batch shelf life, storage guidance and lead times are provided directly by our
            Udaipur team for each enquiry.
          </p>
        </div>
      ) : null}
    </div>
  );
}
