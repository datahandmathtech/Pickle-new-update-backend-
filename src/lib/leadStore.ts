import { promises as fs } from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { BUSINESS_INFO } from "@/content/siteCopy";
import type { EnquiryInput } from "@/lib/validation";

export type LeadStage =
  | "New"
  | "Contacted"
  | "Catalogue/Samples Shared"
  | "Commercial Discussion"
  | "Won"
  | "Lost";

export interface StoredLead {
  id: string;
  createdAt: string;
  stage: LeadStage;
  hotelOrGroupName: string;
  contactName: string;
  designation: EnquiryInput["designation"];
  officialEmail: string;
  contactMobile: string;
  cityDestination: string;
  interestedCategories: string[];
  interestedSkus: string[];
  monthlyRequirement: string;
  requirementUnit: EnquiryInput["requirementUnit"];
  propertyCount: number | null;
  remarks: string;
  consent: {
    accepted: true;
    recordedAt: string;
    policyVersion: string;
  };
  sourceAttribution: EnquiryInput["sourceAttribution"];
  notificationStatus: "sent" | "logged-only" | "failed";
}

const DATA_DIR = path.join(process.cwd(), "data");
const LEADS_FILE = path.join(DATA_DIR, "leads.json");

// Simple sliding-window in-memory rate limiter (6 requests per 15 mins per IP)
const rateMap = new Map<string, number[]>();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 6;

export function checkRateLimit(clientKey: string): { allowed: boolean; retryAfterSec?: number } {
  const now = Date.now();
  const timestamps = (rateMap.get(clientKey) ?? []).filter((ts) => now - ts < WINDOW_MS);
  if (timestamps.length >= MAX_REQUESTS) {
    const oldest = timestamps[0];
    return {
      allowed: false,
      retryAfterSec: Math.ceil((WINDOW_MS - (now - oldest)) / 1000),
    };
  }
  timestamps.push(now);
  rateMap.set(clientKey, timestamps);
  return { allowed: true };
}

async function readAllLeads(): Promise<StoredLead[]> {
  try {
    const raw = await fs.readFile(LEADS_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeAllLeads(leads: StoredLead[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tmpFile = path.join(DATA_DIR, `leads.${crypto.randomUUID()}.tmp`);
  await fs.writeFile(tmpFile, JSON.stringify(leads, null, 2), "utf8");
  await fs.rename(tmpFile, LEADS_FILE);
}

export async function persistLead(input: EnquiryInput): Promise<StoredLead> {
  const now = new Date().toISOString();
  const record: StoredLead = {
    id: `IND-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(2).toString("hex").toUpperCase()}`,
    createdAt: now,
    stage: "New",
    hotelOrGroupName: input.hotelOrGroupName,
    contactName: input.contactName,
    designation: input.designation,
    officialEmail: input.officialEmail,
    contactMobile: input.contactMobile,
    cityDestination: input.cityDestination,
    interestedCategories: input.interestedCategories,
    interestedSkus: input.interestedSkus ?? [],
    monthlyRequirement: input.monthlyRequirement || "Not specified",
    requirementUnit: input.requirementUnit ?? "Not decided",
    propertyCount:
      typeof input.propertyCount === "number" ? input.propertyCount : null,
    remarks: input.remarks ?? "",
    consent: {
      accepted: true,
      recordedAt: now,
      policyVersion: BUSINESS_INFO.privacyPolicyVersion,
    },
    sourceAttribution: input.sourceAttribution ?? {},
    notificationStatus: "logged-only",
  };

  const existing = await readAllLeads();
  existing.unshift(record);
  await writeAllLeads(existing);
  return record;
}

export async function updateLeadNotificationStatus(
  leadId: string,
  status: StoredLead["notificationStatus"]
): Promise<void> {
  const existing = await readAllLeads();
  const updated = existing.map((item) =>
    item.id === leadId ? { ...item, notificationStatus: status } : item
  );
  await writeAllLeads(updated);
}

export async function listLeadsForAdmin(): Promise<StoredLead[]> {
  return readAllLeads();
}

export async function updateLeadStage(
  leadId: string,
  stage: LeadStage
): Promise<StoredLead | null> {
  const existing = await readAllLeads();
  let updatedItem: StoredLead | null = null;
  const next = existing.map((item) => {
    if (item.id === leadId) {
      updatedItem = { ...item, stage };
      return updatedItem;
    }
    return item;
  });
  if (updatedItem) {
    await writeAllLeads(next);
  }
  return updatedItem;
}
