import nodemailer from "nodemailer";
import { BUSINESS_INFO } from "@/content/siteCopy";
import type { StoredLead } from "@/lib/leadStore";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function sendEnquiryNotifications(
  lead: StoredLead
): Promise<"sent" | "logged-only" | "failed"> {
  const smtpHost = process.env.SMTP_HOST;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const notifyTo = process.env.LEAD_NOTIFY_TO || BUSINESS_INFO.email.display;
  const notifyFrom =
    process.env.LEAD_NOTIFY_FROM || `"Indra's Delicacy Hospitality" <${BUSINESS_INFO.email.display}>`;

  if (!smtpHost || !smtpUser || !smtpPass) {
    // Log non-PII summary cleanly when SMTP env vars are not yet configured in staging/local
    console.info(
      `[lead-notify:queued] id=${lead.id} categories=${lead.interestedCategories.join(",")} skus=${lead.interestedSkus.length}`
    );
    return "logged-only";
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const skuSummary =
      lead.interestedSkus.length > 0 ? lead.interestedSkus.join(", ") : "None specified";

    // 1. Internal notification to Shree Jee Grah Udhyog / Indra's Delicacy sales inbox
    await transporter.sendMail({
      from: notifyFrom,
      to: notifyTo,
      replyTo: lead.officialEmail,
      subject: `[Hotel Supply Enquiry ${lead.id}] ${lead.hotelOrGroupName} — ${lead.cityDestination}`,
      html: `
        <div style="font-family: Arial, sans-serif; color: #351912; max-width: 640px;">
          <h2 style="color: #B52218; margin-bottom: 4px;">New Hospitality Supply Enquiry (${escapeHtml(lead.id)})</h2>
          <p style="margin-top: 0; color: #6b4338;">Brand: Indra’s Delicacy | Legal Firm: ${escapeHtml(BUSINESS_INFO.legalFirm)}</p>
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr><td style="padding: 6px; border-bottom: 1px solid #eee;"><strong>Hotel / Group</strong></td><td style="padding: 6px; border-bottom: 1px solid #eee;">${escapeHtml(lead.hotelOrGroupName)}</td></tr>
            <tr><td style="padding: 6px; border-bottom: 1px solid #eee;"><strong>Contact</strong></td><td style="padding: 6px; border-bottom: 1px solid #eee;">${escapeHtml(lead.contactName)} (${escapeHtml(lead.designation)})</td></tr>
            <tr><td style="padding: 6px; border-bottom: 1px solid #eee;"><strong>Email</strong></td><td style="padding: 6px; border-bottom: 1px solid #eee;">${escapeHtml(lead.officialEmail)}</td></tr>
            <tr><td style="padding: 6px; border-bottom: 1px solid #eee;"><strong>Mobile</strong></td><td style="padding: 6px; border-bottom: 1px solid #eee;">${escapeHtml(lead.contactMobile)}</td></tr>
            <tr><td style="padding: 6px; border-bottom: 1px solid #eee;"><strong>Destination</strong></td><td style="padding: 6px; border-bottom: 1px solid #eee;">${escapeHtml(lead.cityDestination)}</td></tr>
            <tr><td style="padding: 6px; border-bottom: 1px solid #eee;"><strong>Categories</strong></td><td style="padding: 6px; border-bottom: 1px solid #eee;">${escapeHtml(lead.interestedCategories.join(", "))}</td></tr>
            <tr><td style="padding: 6px; border-bottom: 1px solid #eee;"><strong>SKUs</strong></td><td style="padding: 6px; border-bottom: 1px solid #eee;">${escapeHtml(skuSummary)}</td></tr>
            <tr><td style="padding: 6px; border-bottom: 1px solid #eee;"><strong>Monthly Est.</strong></td><td style="padding: 6px; border-bottom: 1px solid #eee;">${escapeHtml(lead.monthlyRequirement)} (${escapeHtml(lead.requirementUnit)})</td></tr>
            <tr><td style="padding: 6px; border-bottom: 1px solid #eee;"><strong>Properties</strong></td><td style="padding: 6px; border-bottom: 1px solid #eee;">${lead.propertyCount ?? "Not specified"}</td></tr>
            <tr><td style="padding: 6px; border-bottom: 1px solid #eee;"><strong>Remarks</strong></td><td style="padding: 6px; border-bottom: 1px solid #eee;">${escapeHtml(lead.remarks || "None")}</td></tr>
          </table>
        </div>
      `,
    });

    // 2. Simple acknowledgement to the buyer (no guaranteed dispatch or commercial promises)
    await transporter.sendMail({
      from: notifyFrom,
      to: lead.officialEmail,
      replyTo: notifyTo,
      subject: `Enquiry Received (${lead.id}) — Indra’s Delicacy Hospitality Supply`,
      html: `
        <div style="font-family: Arial, sans-serif; color: #351912; max-width: 600px;">
          <h2 style="color: #B52218;">Thank you for your hospitality enquiry</h2>
          <p>Dear ${escapeHtml(lead.contactName)},</p>
          <p>We have recorded your hotel supply enquiry (Reference: <strong>${escapeHtml(lead.id)}</strong>) for <strong>${escapeHtml(lead.hotelOrGroupName)}</strong>.</p>
          <p>Our Udaipur hospitality team at <strong>${escapeHtml(BUSINESS_INFO.legalFirm)}</strong> (operator of <strong>${escapeHtml(BUSINESS_INFO.brandName)}</strong>) will review your product selections and get in touch to discuss current availability, pack specifications, samples and commercial terms.</p>
          <p style="font-size: 13px; color: #6b4338;">
            Note: All product availability, seasonal status, freight and commercial terms are confirmed individually.<br/>
            Sales Desk: ${BUSINESS_INFO.phones.map((p) => p.display).join(" | ")} · ${BUSINESS_INFO.email.display}<br/>
            ${BUSINESS_INFO.officeAddress}
          </p>
        </div>
      `,
    });

    return "sent";
  } catch (err) {
    console.error("[lead-notify:error]", err instanceof Error ? err.message : "Failed");
    return "failed";
  }
}
