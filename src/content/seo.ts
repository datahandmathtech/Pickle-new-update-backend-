import type { Metadata } from "next";

export interface RouteSeoEntry {
  path: string;
  title: string;
  description: string;
  intent: string;
}

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || "https://indrasdelicacy.com";

export const ALLOW_INDEXING = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";

export const SEO_ROUTES: Record<string, RouteSeoEntry> = {
  "/": {
    path: "/",
    title: "Mewari Pickles, Papad & Spices for Hotels | Indra’s Delicacy",
    description:
      "Mewari pickles, handmade papad and spices for hotels. Heritage dating to 1994. Contact Indra’s Delicacy, Udaipur for bulk-supply enquiries.",
    intent: "Mewari hotel food supplier; pickle supplier hotels",
  },
  "/our-heritage": {
    path: "/our-heritage",
    title: "Our Mewari Food Legacy Since 1994 | Indra’s Delicacy",
    description:
      "Discover the culinary roots of Indra’s Delicacy and its experience supplying Udaipur’s hospitality kitchens.",
    intent: "Udaipur Mewari food heritage",
  },
  "/products": {
    path: "/products",
    title: "Pickles, Papad & Spices for Hotels | Indra’s Delicacy",
    description:
      "View traditional pickles, handmade papad, ground spices and regional specialities for hotel-supply enquiries.",
    intent: "hotel food products; bulk food accompaniments",
  },
  "/products/pickles": {
    path: "/products/pickles",
    title: "Mewari Pickles for Hotel Supply | Indra’s Delicacy",
    description:
      "Explore Keri Besan Gatta, Ker Sangri, mango, lemon and other pickles. Enquire about hotel-supply availability.",
    intent: "Mewari pickles bulk hotel supply",
  },
  "/products/handmade-papad": {
    path: "/products/handmade-papad",
    title: "Handmade Papad for Hotels | Indra’s Delicacy",
    description:
      "Explore handmade moong, chana, urad and specialty papad varieties for hospitality procurement.",
    intent: "handmade papad supplier hotel",
  },
  "/products/spices-masalas": {
    path: "/products/spices-masalas",
    title: "Ground Spices & Masalas for Hotels | Indra’s Delicacy",
    description:
      "Explore red chilli, turmeric, coriander and traditional masalas for hotel kitchens. Discuss spice requirements.",
    intent: "bulk spices for hotel kitchens",
  },
  "/products/other-specialities": {
    path: "/products/other-specialities",
    title: "Rajasthani Specialities for Hotels | Indra’s Delicacy",
    description:
      "Explore chutneys, murabba, khakhra, mukhwas, sharbat and selected Rajasthani specialities for hotel buyers.",
    intent: "Rajasthani food specialities hotels",
  },
  "/hospitality": {
    path: "/hospitality",
    title: "Hotel Pickles, Papad & Spice Supply | Indra’s Delicacy",
    description:
      "Hospitality sourcing from Udaipur: Mewari pickles, handmade papad and spices. Request product and supply information.",
    intent: "hotel procurement food supplier Udaipur",
  },
  "/quality-supply": {
    path: "/quality-supply",
    title: "Traditional Preparation & Supply | Indra’s Delicacy",
    description:
      "Learn about traditional food preparations and how to request product specifications for hotel supply.",
    intent: "hotel supply pickle papad specifications",
  },
  "/contact": {
    path: "/contact",
    title: "Contact for Hotel Supply | Indra’s Delicacy Udaipur",
    description:
      "Contact Indra’s Delicacy for hotel supply enquiries about Mewari pickles, handmade papad and ground spices.",
    intent: "hotel supply enquiries Udaipur",
  },
  "/privacy": {
    path: "/privacy",
    title: "Privacy & Enquiry Data Policy | Indra’s Delicacy",
    description:
      "Privacy notice and hotel procurement enquiry handling by Shree Jee Grah Udhyog (Indra’s Delicacy), Udaipur.",
    intent: "privacy policy enquiry data",
  },
  "/terms": {
    path: "/terms",
    title: "Website Terms of Use | Indra’s Delicacy",
    description:
      "Website terms of use for hospitality procurement enquiries with Indra’s Delicacy / Shree Jee Grah Udhyog.",
    intent: "website terms of use",
  },
};

export function buildRouteMetadata(routePath: string): Metadata {
  const entry = SEO_ROUTES[routePath] ?? SEO_ROUTES["/"];
  const canonicalUrl = ALLOW_INDEXING ? `${SITE_URL}${entry.path === "/" ? "" : entry.path}` : undefined;

  return {
    title: entry.title,
    description: entry.description,
    robots: ALLOW_INDEXING
      ? { index: true, follow: true }
      : { index: false, follow: false },
    ...(canonicalUrl ? { alternates: { canonical: canonicalUrl } } : {}),
    openGraph: {
      title: entry.title,
      description: entry.description,
      type: "website",
      siteName: "Indra’s Delicacy",
      ...(canonicalUrl ? { url: canonicalUrl } : {}),
    },
  };
}
