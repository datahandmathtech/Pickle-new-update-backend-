export const BUSINESS_INFO = {
  brandName: "Indra’s Delicacy",
  legalFirm: "Shree Jee Grah Udhyog",
  heritageReference: "Culinary legacy dating to 1994",
  hospitalityExperience: "More than 10 years serving Udaipur’s hotel industry",
  gstin: "08AKUPB4709M1ZO",
  fssaiLicence: "12222042000261",
  phones: [
    { display: "+91 9001255810", href: "tel:+919001255810" },
    { display: "+91 6367466426", href: "tel:+916367466426" },
  ],
  email: {
    display: "indrasdelicacy@gmail.com",
    href: "mailto:indrasdelicacy@gmail.com",
  },
  officeAddress:
    "Shop No. 5, opposite Divya Jyoti Apartment, Udaipur, Rajasthan 313001, India",
  privacyPolicyVersion: "2026-11-27-v1",
} as const;

export interface NavChildItem {
  label: string;
  href: string;
  description: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: readonly NavChildItem[];
}

export const SITE_COPY = {
  utilityBar: [
    "SINCE 1994 · MEWAR KI SHAAN",
    "KHATTA · TEEKHA · CHATPATA",
    "EXCLUSIVELY FOR HOSPITALITY",
  ],
  header: {
    ctaLabel: "Enquire for Bulk Supply",
    navItems: [
      { label: "Our Heritage", href: "/our-heritage" },
      {
        label: "Products",
        href: "/products",
        children: [
          {
            label: "All Collections",
            href: "/products",
            description: "86 listed items across 9 traditional categories",
          },
          {
            label: "Heritage Pickles",
            href: "/products/pickles",
            description: "Keri Besan Gatta, Ker Sangri, Mango, Lemon & more",
          },
          {
            label: "Handmade Papad",
            href: "/products/handmade-papad",
            description: "Moong, Chana, Urad, Sabudana & Rice papdi varieties",
          },
          {
            label: "Spices & Masalas",
            href: "/products/spices-masalas",
            description: "Ground cooking essentials and regional spice blends",
          },
          {
            label: "Other Specialities",
            href: "/products/other-specialities",
            description: "Chutneys, Murabba, Khakhra, Mukhwas, Sharbat & Mewari sides",
          },
        ],
      },
      { label: "Hospitality", href: "/hospitality" },
      { label: "Quality & Supply", href: "/quality-supply" },
      { label: "Contact", href: "/contact" },
    ] as readonly NavItem[],
  },
  hero: {
    eyebrow: "RETRO RECIPES. BIG FLAVOUR. MEWARI HEART.",
    headlineLead: "A Legacy of Serving",
    headlineAccent: "the Best Pickles.",
    tickerPrefix: "Khatta. Teekha. Chatpata.",
    stickerRepeat: "REPEAT!",
    stickerTopRight: "OLD-SCHOOL FLAVOUR",
    calloutArch: "flavour that makes a statement",
    sealYear: "1994",
    sealSub: "OUR FOOD LEGACY",
    archCaption: "FROM THE HEART OF UDAIPUR",
    body: "Rooted in a Mewari food legacy dating to 1994, Indra’s Delicacy brings traditional pickles, handmade papad and spices to hospitality kitchens. With over a decade of hotel-supply experience in Udaipur, we welcome enquiries from hospitality groups across India.",
    primaryCta: { label: "Meet the Flavour Makers", href: "/our-heritage" },
    secondaryCta: { label: "Enquire for Hotel Supply", href: "/contact" },
    footnoteTitle: "For hotels, resorts and hospitality groups",
    footnoteSub: "Partnership-led · No retail checkout",
    watermarkWord: "CHATPATA",
  },
  flavourTicker: [
    "KHATTA!",
    "TEEKHA!",
    "CHATPATA!",
    "NOT FOR THE BLAND-HEARTED",
    "MADE FOR HOTEL KITCHENS",
  ],
  signatureCollection: {
    kicker: "THE COLLECTION",
    heading: "Flavour with full attitude.",
    intro:
      "Three signature categories take centre stage. The wider portfolio extends across Rajasthani specialities and traditional accompaniments.",
    exploreAllLabel: "Explore Complete Range",
    cards: [
      {
        number: "01",
        sticker: "NOT FOR THE BLAND-HEARTED",
        title: "Heritage Pickles",
        description:
          "Regional recipes and bold accompaniments, from Ker Sangri to Keri Besan Gatta.",
        href: "/products/pickles",
        ctaLabel: "Enquire for Bulk Supply",
        image: "/images/pickles-hospitality-spread.webp",
        imageAlt: "Assortment of traditional Mewari pickles in ceramic barnis and brass bowls",
      },
      {
        number: "02",
        sticker: "CRUNCH HAPPENS!",
        title: "Handmade Papad",
        description:
          "Traditional varieties for hotel tables and buffet service.",
        href: "/products/handmade-papad",
        ctaLabel: "Enquire for Bulk Supply",
        image: "/images/retro-papad-service.webp",
        imageAlt: "Roasted handmade Rajasthani moong, chana and sabudana papad on brass platter",
      },
      {
        number: "03",
        sticker: "A LITTLE SPICE. A LOT OF WOW.",
        title: "Spices & Masalas",
        description:
          "Ground spices and blends for professional kitchens.",
        href: "/products/spices-masalas",
        ctaLabel: "Enquire for Bulk Supply",
        image: "/images/retro-spices-kitchen.webp",
        imageAlt: "Ground Jodhpur red chilli, turmeric, coriander powders and whole spices in wooden bowls",
      },
    ],
  },
  manifesto: {
    headline: "The side dish that steals the show.",
    subline: "Because unforgettable meals deserve unforgettable accompaniments.",
    signature: "1994 SE, SWAAD MEIN TEVAR!",
    ctaLabel: "Explore Our Collections",
    ctaHref: "/products",
  },
  heritageSection: {
    kicker: "OUR HERITAGE",
    heading: "1994 se, swaad mein tevar.",
    body: "At Indra’s Delicacy, tradition is not a decorative detail. It is the starting point for the flavours we create. Our culinary legacy dates back to 1994. Building on those Mewari food traditions, Indra’s Delicacy has worked with Udaipur’s hotel industry for more than a decade.",
    ctaLabel: "Explore Our Heritage",
    ctaHref: "/our-heritage",
    image: "/images/retro-heritage-barnis.webp",
    imageAlt: "Sunlit Mewari courtyard with traditional glazed ceramic barnis and green mango preparation",
  },
  hospitalitySection: {
    kicker: "HOSPITALITY PARTNERSHIPS",
    heading: "Great meals deserve great sides.",
    intro:
      "Whether you’re reviewing your papad selection, looking for a distinctive regional pickle or exploring new spice suppliers, we begin by understanding your requirements.",
    pillars: [
      {
        number: "01",
        title: "A distinctive Mewari touch",
        body: "Regional accompaniments such as Keri Besan Gatta and Ker Sangri pickle alongside classic Indian table favourites.",
      },
      {
        number: "02",
        title: "Hospitality experience",
        body: "More than a decade of working with Udaipur’s hotel kitchens, dining rooms and buffet service teams.",
      },
      {
        number: "03",
        title: "Partnership-led approach",
        body: "Direct conversations covering product selection, sampling, pack preferences, volume and commercial terms.",
      },
    ],
    ctaLabel: "Discuss Requirements",
    ctaHref: "/hospitality",
  },
  qualitySection: {
    kicker: "QUALITY & APPROACH",
    heading: "Tradition belongs at the table.",
    body: "Our portfolio reflects familiar ingredients, time-honoured regional preparations and a practical appreciation for hospitality service. We believe the right accompaniments can make a familiar meal feel unmistakably local.",
    microCopy: "Bland? Not on our watch.",
    ctaLabel: "Quality & Supply",
    ctaHref: "/quality-supply",
    image: "/images/retro-table-hospitality.webp",
    imageAlt: "Indian boutique hotel dining table with brass pickle katoris, crystal murabba, crisp khakhra and rose sharbat",
  },
  sourcingProcess: {
    kicker: "HOW WE WORK",
    heading: "A considered approach to hotel sourcing.",
    note: "Samples, pack sizes, freight and commercial terms are confirmed individually for each hospitality enquiry.",
    steps: [
      {
        step: "STEP 1",
        title: "Discover the range.",
        body: "Browse our 9 traditional categories — from Mewari pickles and handmade papad to ground spices and accompaniments.",
      },
      {
        step: "STEP 2",
        title: "Discuss your requirements.",
        body: "Share your property profile, preferred varieties, estimated monthly requirement and supply location.",
      },
      {
        step: "STEP 3",
        title: "Review the proposal.",
        body: "Our Udaipur team confirms current seasonal availability, pack sizes, sample dispatch and commercial supply terms.",
      },
    ],
    ctaLabel: "Enquire for Supply",
    ctaHref: "/contact",
  },
  enquiryBand: {
    kicker: "HOTEL & HOSPITALITY ENQUIRY",
    heading: "Let’s add a little chatpata to your menu.",
    body: "We welcome enquiries from hotel groups, resorts, chefs and procurement teams looking for traditional, regionally distinctive food products.",
  },
  footer: {
    tagline: "Traditional tastes, thoughtfully prepared for hospitality.",
  },
} as const;

export const PAGE_COPY = {
  heritage: {
    eyebrow: "SINCE 1994 · MEWARI CULINARY ROOTS",
    title: "Rooted in Mewar. Built on Trust.",
    lead: "The food-making legacy behind Indra’s Delicacy dates back to 1994. Rooted in Mewar’s regional ingredients and traditional preparations, the brand brings distinctive pickles, handmade papad and spice preparations to contemporary hospitality kitchens. Indra’s Delicacy also has more than a decade of experience working with Udaipur’s hotel industry.",
    sections: [
      {
        heading: "1994 Se, Swaad Mein Tevar.",
        body: "Our connection to Mewari food traditions reaches back to 1994. What began as a legacy of flavour continues through products that express familiar recipes and a distinctive regional character. These culinary roots are the heart of the brand.",
      },
      {
        heading: "More Than a Decade in Hospitality",
        body: "Our experience of supplying Udaipur hotel kitchens has taught us that great accompaniments support both taste and dining experience. From pickles on the table to papad served with a meal and spices used in cooking, each product must be evaluated against the requirements of the buyer.",
      },
      {
        heading: "A Distinctive Mewari Touch",
        body: "Signature regional preparations such as Keri Besan Gatta pickle and Ker Sangri pickle sit alongside familiar Indian favourites. Together with handmade papad and ground spices, the collection celebrates the flavours that make Mewar memorable.",
      },
      {
        heading: "The Next Chapter",
        body: "We welcome enquiries from hotel owners, chefs, procurement managers and hospitality groups outside Udaipur. We begin with a conversation about product selection, quantities, packaging and supply requirements before proposing a commercial arrangement.",
      },
    ],
  },
  productsIndex: {
    eyebrow: "MASTER COLLECTIONS",
    title: "Flavour Has a Full Portfolio.",
    lead: "From fiery Mewari pickles and handmade papad to ground spices and regional food specialities, Indra’s Delicacy brings a broad range of traditional accompaniments to hospitality procurement. Explore the collections and contact our team for current product specifications, available packaging and supply discussions.",
    beyondHeading: "Beyond the Usual",
    beyondBody:
      "The wider range covers chutneys, murabba, khakhra, mukhwas and candies, sharbat, and selected handmade Rajasthani specialities. We welcome discussions about suitable products and seasonally available varieties for hospitality use.",
  },
  hospitality: {
    eyebrow: "FOR HOTELS, RESORTS & F&B TEAMS",
    title: "Great Meals Deserve Great Sides.",
    lead: "Every hospitality property has its own dining identity. Indra’s Delicacy works with hotel and resort buyers to explore regional pickle, handmade papad and spice requirements that suit their menus and operating needs.",
    bringHeading: "What We Bring to the Table",
    pillars: [
      {
        title: "Distinctive Mewari flavours",
        body: "Regional accompaniments that can complement Indian hospitality menus.",
      },
      {
        title: "Udaipur hospitality experience",
        body: "More than ten years of supplying local hotel kitchens.",
      },
      {
        title: "Relationship-led sourcing",
        body: "Conversations covering product selection, volume, packaging, sampling and supply terms.",
      },
    ],
    processHeading: "A Straightforward Sourcing Process",
    steps: [
      "Explore our ranges and shortlist the products relevant to your kitchens.",
      "Share your property details, estimated monthly quantity, supply location and packaging preferences.",
      "Discuss product availability, sample requests and commercial supply terms with our team.",
    ],
  },
  qualitySupply: {
    eyebrow: "PREPARATION & PROCUREMENT",
    title: "Tradition Belongs at the Table.",
    lead: "Our product identity is built on regional recipes, familiar ingredients and the practical understanding gained from working with Udaipur’s hospitality industry. We welcome requests for current product specifications and supply information.",
    detailsHeading: "The Details Matter",
    detailsBody:
      "Hotel procurement may require product ingredient information, pack sizes, shelf life, storage guidance, minimum quantities, lead times, food-safety particulars and transport terms. These details must be verified for the specific item and order before they are published or committed.",
    questionsHeading: "Questions About a Specific Product?",
    questionsBody:
      "Share the item, intended use and required volume. Our team will review what information is available and discuss suitable packaging and supply arrangements.",
    specTopics: [
      "Product ingredient information (confirmed per SKU)",
      "Available bulk & hospitality pack sizes",
      "Batch shelf life & storage guidance",
      "Minimum order quantity & seasonal status",
      "Dispatch lead times & freight terms",
      "Authorised FSSAI & GSTIN particulars",
    ],
  },
  contact: {
    eyebrow: "PROCUREMENT DESK · UDAIPUR",
    title: "Let’s Add a Little Chatpata to Your Menu.",
    lead: "Reviewing your pickle range, looking for handmade papad or planning a spice procurement requirement? Tell us about your hotel or hospitality group, the products you are interested in and the volumes you anticipate. Our team will respond to discuss the available range and next steps.",
  },
} as const;
