import { z } from "zod";

export const DESIGNATIONS = [
  "Purchase",
  "Executive Chef",
  "F&B",
  "Owner",
  "Other",
] as const;

export const ENQUIRY_CATEGORY_OPTIONS = [
  "Heritage Pickles",
  "Handmade Papad",
  "Spices & Masalas",
  "Chutneys",
  "Murabba",
  "Khakhra",
  "Mukhwas & Candies",
  "Sharbat",
  "Rajasthani Handmade Specialities",
] as const;

export const REQUIREMENT_UNITS = [
  "kg / month",
  "jars / month",
  "packs / month",
  "Not decided",
] as const;

function sanitizeText(val: string): string {
  return val.replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ").trim();
}

export const enquirySchema = z.object({
  hotelOrGroupName: z
    .string()
    .transform(sanitizeText)
    .pipe(
      z
        .string()
        .min(2, "Enter your hotel or hospitality group name (min 2 characters).")
        .max(120, "Hotel or group name must be 120 characters or less.")
    ),
  contactName: z
    .string()
    .transform(sanitizeText)
    .pipe(
      z
        .string()
        .min(2, "Enter procurement contact name (min 2 characters).")
        .max(100, "Contact name must be 100 characters or less.")
    ),
  designation: z.enum(DESIGNATIONS, {
    errorMap: () => ({ message: "Please select a role or designation." }),
  }),
  officialEmail: z
    .string()
    .trim()
    .toLowerCase()
    .email("Enter a valid official email address.")
    .max(160, "Email address is too long."),
  contactMobile: z
    .string()
    .trim()
    .refine((val) => {
      const cleaned = val.replace(/[\s\-().]/g, "");
      return /^\+?[1-9]\d{7,14}$/.test(cleaned) || /^[6-9]\d{9}$/.test(cleaned);
    }, "Enter a valid Indian or international mobile number with dial code (e.g. +91 98XXXXXXXX)."),
  cityDestination: z
    .string()
    .transform(sanitizeText)
    .pipe(
      z
        .string()
        .min(2, "Enter hotel city / supply destination.")
        .max(160, "Destination must be 160 characters or less.")
    ),
  interestedCategories: z
    .array(z.string().transform(sanitizeText))
    .min(1, "Select at least one product category of interest.")
    .max(12),
  interestedSkus: z
    .array(z.string().transform(sanitizeText))
    .max(30)
    .optional()
    .default([]),
  monthlyRequirement: z
    .string()
    .transform(sanitizeText)
    .pipe(z.string().max(60))
    .optional()
    .default(""),
  requirementUnit: z.enum(REQUIREMENT_UNITS).optional().default("Not decided"),
  propertyCount: z
    .union([
      z.literal(""),
      z.null(),
      z.undefined(),
      z.coerce.number().int().min(1, "Must be at least 1 property.").max(1000),
    ])
    .optional(),
  remarks: z
    .string()
    .transform(sanitizeText)
    .pipe(z.string().max(1000, "Remarks must be 1000 characters or less."))
    .optional()
    .default(""),
  consentAccepted: z.literal(true, {
    errorMap: () => ({
      message: "Please acknowledge the privacy notice before submitting.",
    }),
  }),
  sourceAttribution: z
    .object({
      utmSource: z.string().max(120).optional(),
      utmMedium: z.string().max(120).optional(),
      utmCampaign: z.string().max(120).optional(),
      landingPage: z.string().max(300).optional(),
      referrer: z.string().max(400).optional(),
      sourcePage: z.string().max(300).optional(),
    })
    .optional()
    .default({}),
  // Anti-bot checks
  _website: z.string().max(200).optional().default(""),
  _formOpenedAt: z.number().optional(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
