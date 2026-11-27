export type ProductStatus = "published" | "seasonal" | "draft" | "unavailable";

export type CollectionRouteSlug =
  | "pickles"
  | "handmade-papad"
  | "spices-masalas"
  | "other-specialities";

export interface ProductSku {
  id: string;
  slug: string;
  displayName: string;
  categoryKey: CategoryKey;
  collectionRoute: CollectionRouteSlug;
  status: ProductStatus;
  shortDescription: string;
  heroImage: string;
  gallery?: string[];
  ingredients?: string;
  allergens?: string;
  storage?: string;
  shelfLife?: string;
  availablePackSizes?: string;
  minimumOrder?: string;
  supplyAvailability?: string;
  leadTime?: string;
}

export type CategoryKey =
  | "pickles"
  | "chutneys"
  | "murabba"
  | "papad"
  | "khakhra"
  | "mukhwas-candies"
  | "sharbat"
  | "spices-masalas"
  | "rajasthani-specialities";

export interface CategoryMeta {
  key: CategoryKey;
  title: string;
  collectionRoute: CollectionRouteSlug;
  heroImage: string;
  subtitle: string;
}

export interface CollectionPageSpec {
  slug: CollectionRouteSlug;
  title: string;
  sticker: string;
  headline: string;
  lead: string;
  secondaryHeading: string;
  secondaryBody: string;
  ctaLabel: string;
  heroImage: string;
  heroImageAlt: string;
  includedCategories: CategoryKey[];
  catalogueNote?: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    key: "pickles",
    title: "Pickles",
    collectionRoute: "pickles",
    heroImage: "/images/studio-barni-stoneware.webp",
    subtitle: "24 named regional & classic pickle varieties",
  },
  {
    key: "papad",
    title: "Handmade Papad",
    collectionRoute: "handmade-papad",
    heroImage: "/images/retro-papad-service.webp",
    subtitle: "14 traditional lentil, sabudana & rice papad varieties",
  },
  {
    key: "spices-masalas",
    title: "Spices & Masalas",
    collectionRoute: "spices-masalas",
    heroImage: "/images/retro-spices-kitchen.webp",
    subtitle: "9 ground cooking essentials & regional masala blends",
  },
  {
    key: "chutneys",
    title: "Chutneys",
    collectionRoute: "other-specialities",
    heroImage: "/images/cat-chutneys.webp",
    subtitle: "3 tangy table chutney accompaniments",
  },
  {
    key: "murabba",
    title: "Murabba",
    collectionRoute: "other-specialities",
    heroImage: "/images/cat-murabba.webp",
    subtitle: "2 traditional fruit preserves",
  },
  {
    key: "khakhra",
    title: "Khakhra",
    collectionRoute: "other-specialities",
    heroImage: "/images/cat-khakhra.webp",
    subtitle: "5 crisp roasted khakhra flavours",
  },
  {
    key: "mukhwas-candies",
    title: "Mukhwas & Candies",
    collectionRoute: "other-specialities",
    heroImage: "/images/cat-mukhwas.webp",
    subtitle: "14 mouth fresheners, golis & traditional candies",
  },
  {
    key: "sharbat",
    title: "Sharbat",
    collectionRoute: "other-specialities",
    heroImage: "/images/cat-sharbat.webp",
    subtitle: "7 traditional cooling beverage flavours",
  },
  {
    key: "rajasthani-specialities",
    title: "Rajasthani Handmade Specialities",
    collectionRoute: "other-specialities",
    heroImage: "/images/cat-rajasthani.webp",
    subtitle: "8 sun-dried Mewari & Rajasthani pantry preparations",
  },
];

export const COLLECTION_PAGES: Record<CollectionRouteSlug, CollectionPageSpec> = {
  pickles: {
    slug: "pickles",
    title: "Heritage Pickles",
    sticker: "NOT FOR THE BLAND-HEARTED",
    headline: "Not for the Bland-Hearted.",
    lead: "Our pickle collection is shaped by the bold, memorable taste of Indian and Mewari preparations. From signature regional recipes such as Keri Besan Gatta and Ker Sangri to familiar mango, lemon and chilli favourites, Indra’s Delicacy offers hotels a distinctive selection of table accompaniments.",
    secondaryHeading: "From Mewar, With a Little Extra Tevar.",
    secondaryBody:
      "Explore the flavours best suited to your dining experience. Share your preferred varieties, estimated monthly requirements, packaging needs and location, and our team will discuss current availability and supply possibilities.",
    ctaLabel: "Enquire for Pickle Supply",
    heroImage: "/images/pickles-hospitality-spread.webp",
    heroImageAlt: "Traditional Mewari and Indian pickles in ceramic barnis and brass bowls",
    includedCategories: ["pickles"],
    catalogueNote:
      "Catalogue record includes 24 named pickle varieties. Seasonal availability, pack sizes and individual specifications are confirmed upon enquiry.",
  },
  "handmade-papad": {
    slug: "handmade-papad",
    title: "Handmade Papad",
    sticker: "CRUNCH HAPPENS!",
    headline: "Crunch Happens!",
    lead: "A memorable meal deserves a memorable crunch. Indra’s Delicacy offers handmade papad prepared in traditional varieties, including moong, chana, urad and a selection of seasoned and specialty options.",
    secondaryHeading: "Handmade Character. Hospitality Focus.",
    secondaryBody:
      "With more than a decade of experience serving Udaipur hotel kitchens, we understand the value of selecting accompaniments that suit the property’s menu, serving style and procurement needs. Enquire about the current range and available supply arrangements.",
    ctaLabel: "Discuss Handmade Papad Requirements",
    heroImage: "/images/retro-papad-service.webp",
    heroImageAlt: "Roasted handmade Rajasthani moong, chana and sabudana papad on brass platter",
    includedCategories: ["papad"],
  },
  "spices-masalas": {
    slug: "spices-masalas",
    title: "Spices & Masalas",
    sticker: "A LITTLE SPICE. A LOT OF WOW.",
    headline: "A Little Spice. A Lot of Wow.",
    lead: "Our spice collection brings familiar Indian cooking essentials and selected traditional blends to hospitality kitchens. Explore ground red chilli, turmeric and coriander powders alongside jeeravan and other masalas used in Indian and regional preparations.",
    secondaryHeading: "Let the Kitchen Do the Talking.",
    secondaryBody:
      "Tell us what your kitchen uses, how frequently you procure and whether specific packaging or supply arrangements are required. Our team will review the product range and discuss the next steps.",
    ctaLabel: "Enquire About Spices & Masalas",
    heroImage: "/images/retro-spices-kitchen.webp",
    heroImageAlt: "Ground Jodhpur red chilli, turmeric, coriander powders and whole spices in wooden bowls",
    includedCategories: ["spices-masalas"],
  },
  "other-specialities": {
    slug: "other-specialities",
    title: "Other Specialities",
    sticker: "MEWAR TABLE FAVOURITES",
    headline: "A Little More to the Mewar Table.",
    lead: "Beyond our flagship pickle, papad and spice collections, Indra’s Delicacy offers traditional accompaniments and specialities including chutneys, murabba, khakhra, mukhwas and candies, sharbat, and selected Rajasthani food products.",
    secondaryHeading: "Curated for F&B & Dining Rooms",
    secondaryBody:
      "The portfolio is suitable for discussion with hotel chefs, F&B teams and procurement managers evaluating regional flavours and guest-serving requirements. Availability, seasonal status, packaging formats and commercial terms can be confirmed with our team.",
    ctaLabel: "Request the Full Product Catalogue",
    heroImage: "/images/retro-table-hospitality.webp",
    heroImageAlt: "Rajasthani hospitality table with sharbat, murabba, khakhra, mukhwas and pickles",
    includedCategories: [
      "chutneys",
      "murabba",
      "khakhra",
      "mukhwas-candies",
      "sharbat",
      "rajasthani-specialities",
    ],
  },
};

function toSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/\(|\)/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function makeSku(
  idx: number,
  displayName: string,
  categoryKey: CategoryKey,
  collectionRoute: CollectionRouteSlug,
  heroImage: string,
  shortDescription: string,
  statusOverride?: ProductStatus
): ProductSku {
  const isSeasonal = displayName.toLowerCase().includes("(seasonal)");
  return {
    id: `${categoryKey}-${idx}`,
    slug: toSlug(displayName),
    displayName,
    categoryKey,
    collectionRoute,
    status: statusOverride ?? (isSeasonal ? "seasonal" : "published"),
    shortDescription,
    heroImage,
    supplyAvailability: isSeasonal
      ? "Seasonal availability — confirm current batch with our Udaipur team"
      : "Confirm pack sizes, availability & lead time on enquiry",
  };
}

// Complete 86 named entries from supplied catalogue register (Blueprint Section 16).
// Pickles: 24 named | Chutneys: 3 | Murabba: 2 | Handmade Papad: 14 | Khakhra: 5 |
// Mukhwas & Candies: 14 | Sharbat: 7 | Spices & Masalas: 9 | Rajasthani Handmade Specialities: 8
// Total = 86 named entries across 9 categories.
export const PRODUCT_CATALOG: ProductSku[] = [
  // 1. Pickles (24 named)
  ...[
    "Mango Pickle",
    "Mango Gud Pickle (Sweet)",
    "Mixed Pickle",
    "Keri Besan Gatta Pickle",
    "Garlic Pickle",
    "Lemon Pickle",
    "Lemon Pickle (Spicy)",
    "Lemon Pickle (Sweet)",
    "Gunda Pickle",
    "Ker Pickle",
    "Ker Sangri Pickle",
    "Green Chilli Pickle",
    "Red Chilli Pickle",
    "Hing Keri Pickle (Seasonal)",
    "Lachha Keri Pickle",
    "Amla Pickle (Seasonal)",
    "Turmeric Pickle (Seasonal)",
    "Carrot Pickle",
    "Cauliflower Pickle",
    "Radish Pickle (Mooli)",
    "Shalgam Pickle (Turnip)",
    "Karela Pickle",
    "Jackfruit Pickle",
    "Onion Pickle",
  ].map((name, idx) =>
    makeSku(
      idx + 1,
      name,
      "pickles",
      "pickles",
      "/images/pickles-hospitality-spread.webp",
      `Traditional Mewari-style ${name.replace(" (Seasonal)", "")} prepared for hospitality dining and buffet service.`
    )
  ),

  // 2. Chutneys (3 named)
  ...["Lemon Chutney", "Tomato Chutney", "Garlic Chilli Chutney"].map((name, idx) =>
    makeSku(
      idx + 1,
      name,
      "chutneys",
      "other-specialities",
      "/images/spices-chutneys.webp",
      `Classic Indian table ${name} suitable for hotel thalis, snacks and accompaniment counters.`
    )
  ),

  // 3. Murabba (2 named)
  ...["Mango Murabba", "Amla Murabba (Seasonal)"].map((name, idx) =>
    makeSku(
      idx + 1,
      name,
      "murabba",
      "other-specialities",
      "/images/drinks-sharbat-murabba.webp",
      `Traditional ${name.replace(" (Seasonal)", "")} preserve for Indian dining rooms and breakfast service.`
    )
  ),

  // 4. Handmade Papad (14 named)
  ...[
    "Moong Papad",
    "Chana Papad",
    "Urad Papad",
    "Chana Methi Papad",
    "Chana Lahsun Papad",
    "Moong Lahsun Papad",
    "Sabudana Masala Papad",
    "Sabudana Jeera Papad",
    "Sabudana Tikki",
    "Rice Palak Papdi",
    "Rice Beetroot Papdi",
    "Rice Tomato Papdi",
    "Rice Chilli Papdi",
    "Rice Papdi",
  ].map((name, idx) =>
    makeSku(
      idx + 1,
      name,
      "papad",
      "handmade-papad",
      "/images/snacks-papad-khakhra.webp",
      `Traditional handmade ${name} suited to restaurant table service, thalis and buffet counters.`
    )
  ),

  // 5. Khakhra (5 named)
  ...[
    "Plain Khakhra",
    "Methi Khakhra",
    "Masala Khakhra",
    "Jeera Khakhra",
    "Coin Khakhra",
  ].map((name, idx) =>
    makeSku(
      idx + 1,
      name,
      "khakhra",
      "other-specialities",
      "/images/snacks-papad-khakhra.webp",
      `Crisp roasted ${name} for hotel tea lounges, room amenities and breakfast assortments.`
    )
  ),

  // 6. Mukhwas & Candies (14 named — includes Jelly Joy per Section 16)
  ...[
    "Rajasthani Mukhwas",
    "Mumbai Mix Mukhwas",
    "Madrasi Saunf",
    "Anardana Goli",
    "Hing Peda",
    "Jeera Goli",
    "Banarasi Paan",
    "Calcutta Paan",
    "Jelly Joy",
    "Chatpata Amla Candy",
    "Amla Candy (Sweet)",
    "Imli Candy",
    "Mango Slice",
    "Dry Ginger Slice",
  ].map((name, idx) =>
    makeSku(
      idx + 1,
      name,
      "mukhwas-candies",
      "other-specialities",
      "/images/drinks-sharbat-murabba.webp",
      `After-meal accompaniment: ${name} for hotel restaurants, banquet billing desks and lounges.`
    )
  ),

  // 7. Sharbat (7 named)
  ...[
    "Rose Sharbat",
    "Mango Mint Sharbat",
    "Saunf Sharbat",
    "Paan Sharbat",
    "Khus Sharbat",
    "Elaichi Sharbat",
    "Lemon Sharbat",
  ].map((name, idx) =>
    makeSku(
      idx + 1,
      name,
      "sharbat",
      "other-specialities",
      "/images/drinks-sharbat-murabba.webp",
      `Traditional cooling ${name} crafted for hospitality welcome drinks and summer menus.`
    )
  ),

  // 8. Spices & Masalas (9 named)
  ...[
    "Jodhpur Red Chilli Powder",
    "Turmeric Powder",
    "Coriander Powder",
    "Jeeravan Masala",
    "Methi Masala",
    "Chhas Masala",
    "Garam Masala",
    "Chai Masala",
    "Hing (Asafoetida)",
  ].map((name, idx) =>
    makeSku(
      idx + 1,
      name,
      "spices-masalas",
      "spices-masalas",
      "/images/spices-chutneys.webp",
      `Kitchen spice essential: ${name} for commercial culinary preparation and bulk procurement.`
    )
  ),

  // 9. Rajasthani Handmade Specialities (8 named)
  ...[
    "Moong Wadi",
    "Chawla Wadi",
    "Rabodi (Chhas)",
    "Makki Papadi",
    "Khicha",
    "Gehu Kheech",
    "Makki Kheech",
    "Makki Ghaat",
  ].map((name, idx) =>
    makeSku(
      idx + 1,
      name,
      "rajasthani-specialities",
      "other-specialities",
      "/images/heritage-craft.webp",
      `Regional Rajasthani handmade speciality: ${name} for authentic Mewari and Marwari hospitality menus.`
    )
  ),
];

export function getPublicProducts(): ProductSku[] {
  return PRODUCT_CATALOG.filter((item) => item.status !== "draft");
}

export function getProductsByCollection(slug: CollectionRouteSlug): ProductSku[] {
  return getPublicProducts().filter((item) => item.collectionRoute === slug);
}

export function getProductsByCategory(categoryKey: CategoryKey): ProductSku[] {
  return getPublicProducts().filter((item) => item.categoryKey === categoryKey);
}
