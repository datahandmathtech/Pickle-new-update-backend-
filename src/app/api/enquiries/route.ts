import { NextRequest, NextResponse } from "next/server";
import { enquirySchema } from "@/lib/validation";
import {
  checkRateLimit,
  listLeadsForAdmin,
  persistLead,
  updateLeadNotificationStatus,
  updateLeadStage,
  type LeadStage,
} from "@/lib/leadStore";
import { sendEnquiryNotifications } from "@/lib/notifications";

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "unknown";
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const rate = checkRateLimit(ip);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: `Too many enquiry submissions. Please try again in ${rate.retryAfterSec ?? 60} seconds or call our sales desk directly.`,
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] || "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return NextResponse.json(
      {
        ok: false,
        error: "Please review the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  // Anti-spam honeypot & fast-submit bot guard
  if (parsed.data._website && parsed.data._website.trim().length > 0) {
    return NextResponse.json(
      { ok: false, error: "Spam detection triggered." },
      { status: 400 }
    );
  }
  if (
    typeof parsed.data._formOpenedAt === "number" &&
    Date.now() - parsed.data._formOpenedAt < 1000
  ) {
    return NextResponse.json(
      { ok: false, error: "Please take a moment to verify your enquiry details before submitting." },
      { status: 400 }
    );
  }

  try {
    const lead = await persistLead(parsed.data);
    const notifyStatus = await sendEnquiryNotifications(lead);
    await updateLeadNotificationStatus(lead.id, notifyStatus);

    return NextResponse.json(
      {
        ok: true,
        leadId: lead.id,
        notificationStatus: notifyStatus,
        receivedAt: lead.createdAt,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[api/enquiries:POST]", err instanceof Error ? err.message : "Server error");
    return NextResponse.json(
      {
        ok: false,
        error:
          "Unable to save your enquiry right now. Please retry or reach our Udaipur sales desk directly.",
      },
      { status: 500 }
    );
  }
}

function isAdminAuthorized(req: NextRequest): boolean {
  const secret = process.env.LEAD_ADMIN_SECRET;
  if (!secret || secret.length < 12) return false;
  const auth = req.headers.get("authorization");
  return auth === `Bearer ${secret}`;
}

export async function GET(req: NextRequest) {
  if (!isAdminAuthorized(req)) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const leads = await listLeadsForAdmin();
  return NextResponse.json({ ok: true, count: leads.length, leads });
}

const VALID_STAGES: LeadStage[] = [
  "New",
  "Contacted",
  "Catalogue/Samples Shared",
  "Commercial Discussion",
  "Won",
  "Lost",
];

export async function PATCH(req: NextRequest) {
  if (!isAdminAuthorized(req)) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const body = (await req.json().catch(() => null)) as {
    leadId?: string;
    stage?: LeadStage;
  } | null;

  if (!body?.leadId || !body?.stage || !VALID_STAGES.includes(body.stage)) {
    return NextResponse.json({ ok: false, error: "Invalid leadId or stage" }, { status: 400 });
  }

  const updated = await updateLeadStage(body.leadId, body.stage);
  if (!updated) {
    return NextResponse.json({ ok: false, error: "Lead not found" }, { status: 404 });
  }
  return NextResponse.json({ ok: true, lead: updated });
}
