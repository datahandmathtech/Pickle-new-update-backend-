"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { CheckCircle2, AlertCircle, Send, RotateCcw } from "lucide-react";
import {
  DESIGNATIONS,
  ENQUIRY_CATEGORY_OPTIONS,
  REQUIREMENT_UNITS,
} from "@/lib/validation";
import { BUSINESS_INFO } from "@/content/siteCopy";
import { trackEvent } from "@/lib/analytics";

interface EnquiryFormProps {
  defaultCategory?: string;
  defaultSku?: string;
  originLabel?: string;
}

export function EnquiryForm({
  defaultCategory,
  defaultSku,
  originLabel = "site",
}: EnquiryFormProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const openedAtRef = useRef<number>(Date.now());

  const [hotelOrGroupName, setHotelOrGroupName] = useState("");
  const [contactName, setContactName] = useState("");
  const [designation, setDesignation] = useState<(typeof DESIGNATIONS)[number]>("Purchase");
  const [officialEmail, setOfficialEmail] = useState("");
  const [contactMobile, setContactMobile] = useState("");
  const [cityDestination, setCityDestination] = useState("");
  const [interestedCategories, setInterestedCategories] = useState<string[]>(() => {
    const fromQuery = searchParams?.get("category");
    const candidate = fromQuery || defaultCategory;
    if (
      candidate &&
      ENQUIRY_CATEGORY_OPTIONS.includes(
        candidate as (typeof ENQUIRY_CATEGORY_OPTIONS)[number]
      )
    ) {
      return [candidate];
    }
    return [];
  });
  const [skuText, setSkuText] = useState(() => {
    const fromQuery = searchParams?.get("sku");
    return fromQuery || defaultSku || "";
  });
  const [monthlyRequirement, setMonthlyRequirement] = useState("");
  const [requirementUnit, setRequirementUnit] =
    useState<(typeof REQUIREMENT_UNITS)[number]>("Not decided");
  const [propertyCount, setPropertyCount] = useState("");
  const [remarks, setRemarks] = useState("");
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submittedLead, setSubmittedLead] = useState<{
    leadId: string;
    receivedAt: string;
  } | null>(null);

  // Sync query params if user navigates directly from a product page
  useEffect(() => {
    const qCat = searchParams?.get("category");
    const qSku = searchParams?.get("sku");
    if (
      qCat &&
      ENQUIRY_CATEGORY_OPTIONS.includes(qCat as (typeof ENQUIRY_CATEGORY_OPTIONS)[number])
    ) {
      setInterestedCategories((prev) => (prev.includes(qCat) ? prev : [...prev, qCat]));
    }
    if (qSku) {
      setSkuText((prev) => (prev ? (prev.includes(qSku) ? prev : `${prev}, ${qSku}`) : qSku));
    }
  }, [searchParams]);

  const toggleCategory = (cat: string) => {
    setInterestedCategories((prev) =>
      prev.includes(cat) ? prev.filter((item) => item !== cat) : [...prev, cat]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFieldErrors({});
    setServerError(null);

    const interestedSkus = skuText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 30);

    const sourceAttribution = {
      utmSource: searchParams?.get("utm_source") || undefined,
      utmMedium: searchParams?.get("utm_medium") || undefined,
      utmCampaign: searchParams?.get("utm_campaign") || undefined,
      landingPage: typeof window !== "undefined" ? window.location.pathname : pathname,
      referrer: typeof document !== "undefined" ? document.referrer || undefined : undefined,
      sourcePage: `${pathname} (${originLabel})`,
    };

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          hotelOrGroupName,
          contactName,
          designation,
          officialEmail,
          contactMobile,
          cityDestination,
          interestedCategories,
          interestedSkus,
          monthlyRequirement,
          requirementUnit,
          propertyCount: propertyCount ? Number(propertyCount) : "",
          remarks,
          consentAccepted,
          sourceAttribution,
          _website: honeypot,
          _formOpenedAt: openedAtRef.current,
        }),
      });

      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: Record<string, string>;
        leadId?: string;
        receivedAt?: string;
      } | null;

      if (!res.ok || !data?.ok || !data.leadId) {
        if (data?.fieldErrors) setFieldErrors(data.fieldErrors);
        setServerError(
          data?.error ||
            "Could not submit your enquiry. Please check your entries or contact our Udaipur sales desk."
        );
        trackEvent("form_error", {
          error_type: res.status === 400 ? "validation" : "server_error",
        });
        setSubmitting(false);
        return;
      }

      // Fire GA4 generate_lead ONLY after confirmed backend persistence, with ZERO PII
      trackEvent("generate_lead", {
        page_location: pathname,
        product_category: interestedCategories.join(", "),
        enquiry_type: "hotel_bulk_supply",
      });

      setSubmittedLead({
        leadId: data.leadId,
        receivedAt: data.receivedAt || new Date().toISOString(),
      });
    } catch {
      setServerError(
        "Network interruption while submitting. Your entries are preserved — please retry or call our sales desk directly."
      );
      trackEvent("form_error", { error_type: "network_error" });
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedLead) {
    return (
      <div
        role="status"
        className="retro-shadow border-2 border-[#351912] bg-[#FFF1D6] p-6 text-[#351912] sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-7 w-7 shrink-0 text-[#2E6F40]" />
          <div>
            <span className="inline-block border border-[#351912] bg-[#F5B51B] px-2.5 py-0.5 text-[11px] font-extrabold tracking-widest uppercase">
              Enquiry Recorded · {submittedLead.leadId}
            </span>
            <h3 className="font-display mt-3 text-2xl font-bold sm:text-3xl">
              Thank you. Your hotel supply enquiry has been received.
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#573228]">
              Our Udaipur team at <strong>{BUSINESS_INFO.legalFirm}</strong> (
              <strong>{BUSINESS_INFO.brandName}</strong>) will review your requirements and get in
              touch regarding product availability, seasonal status, sample dispatch and commercial
              terms.
            </p>
            <p className="mt-3 text-xs text-[#6B4338]">
              Immediate assistance:{" "}
              <a
                href={BUSINESS_INFO.phones[0].href}
                onClick={() =>
                  trackEvent("click_call", { phone_location: "enquiry_confirmation" })
                }
                className="font-bold text-[#B52218] underline"
              >
                {BUSINESS_INFO.phones[0].display}
              </a>{" "}
              &middot;{" "}
              <a
                href={BUSINESS_INFO.email.href}
                onClick={() =>
                  trackEvent("click_email", { email_location: "enquiry_confirmation" })
                }
                className="font-bold text-[#B52218] underline"
              >
                {BUSINESS_INFO.email.display}
              </a>
            </p>

            <button
              type="button"
              onClick={() => {
                setSubmittedLead(null);
                setHotelOrGroupName("");
                setContactName("");
                setOfficialEmail("");
                setContactMobile("");
                setCityDestination("");
                setRemarks("");
                setConsentAccepted(false);
                openedAtRef.current = Date.now();
              }}
              className="mt-5 inline-flex min-h-11 cursor-pointer items-center gap-2 border-2 border-[#351912] bg-white px-4 py-2 text-xs font-extrabold text-[#351912] hover:bg-[#F5B51B]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Submit Another Enquiry</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="retro-shadow border-2 border-[#351912] bg-[#FFF1D6] p-6 text-[#351912] sm:p-8"
    >
      {/* Hidden anti-spam honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="enquiry-website">Website</label>
        <input
          id="enquiry-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {serverError ? (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2.5 border-2 border-[#9B0910] bg-[#FFE4E1] p-3.5 text-xs font-semibold text-[#9B0910]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <div>
            <p>{serverError}</p>
            <p className="mt-1 text-[#351912]">
              Direct desk:{" "}
              <a href={BUSINESS_INFO.phones[0].href} className="underline">
                {BUSINESS_INFO.phones[0].display}
              </a>{" "}
              |{" "}
              <a href={BUSINESS_INFO.email.href} className="underline">
                {BUSINESS_INFO.email.display}
              </a>
            </p>
          </div>
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Hotel or group name */}
        <div className="sm:col-span-2">
          <label htmlFor="hotelOrGroupName" className="block text-xs font-extrabold uppercase">
            Hotel or Hospitality Group Name <span className="text-[#B52218]">*</span>
          </label>
          <input
            id="hotelOrGroupName"
            type="text"
            required
            value={hotelOrGroupName}
            onChange={(e) => setHotelOrGroupName(e.target.value)}
            placeholder="e.g. Heritage Palace Hotel & Resorts"
            className="mt-1.5 min-h-11 w-full border-2 border-[#351912] bg-white px-3.5 py-2.5 text-sm text-[#351912]"
          />
          {fieldErrors.hotelOrGroupName ? (
            <p className="mt-1 text-xs font-bold text-[#9B0910]">
              {fieldErrors.hotelOrGroupName}
            </p>
          ) : null}
        </div>

        {/* Procurement contact name */}
        <div>
          <label htmlFor="contactName" className="block text-xs font-extrabold uppercase">
            Procurement Contact Name <span className="text-[#B52218]">*</span>
          </label>
          <input
            id="contactName"
            type="text"
            required
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            placeholder="Full name"
            className="mt-1.5 min-h-11 w-full border-2 border-[#351912] bg-white px-3.5 py-2.5 text-sm text-[#351912]"
          />
          {fieldErrors.contactName ? (
            <p className="mt-1 text-xs font-bold text-[#9B0910]">{fieldErrors.contactName}</p>
          ) : null}
        </div>

        {/* Role / designation */}
        <div>
          <label htmlFor="designation" className="block text-xs font-extrabold uppercase">
            Role / Designation <span className="text-[#B52218]">*</span>
          </label>
          <select
            id="designation"
            value={designation}
            onChange={(e) => setDesignation(e.target.value as (typeof DESIGNATIONS)[number])}
            className="mt-1.5 min-h-11 w-full border-2 border-[#351912] bg-white px-3.5 py-2.5 text-sm text-[#351912]"
          >
            {DESIGNATIONS.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
          {fieldErrors.designation ? (
            <p className="mt-1 text-xs font-bold text-[#9B0910]">{fieldErrors.designation}</p>
          ) : null}
        </div>

        {/* Official email */}
        <div>
          <label htmlFor="officialEmail" className="block text-xs font-extrabold uppercase">
            Official Email <span className="text-[#B52218]">*</span>
          </label>
          <input
            id="officialEmail"
            type="email"
            required
            value={officialEmail}
            onChange={(e) => setOfficialEmail(e.target.value)}
            placeholder="procurement@hotelgroup.com"
            className="mt-1.5 min-h-11 w-full border-2 border-[#351912] bg-white px-3.5 py-2.5 text-sm text-[#351912]"
          />
          {fieldErrors.officialEmail ? (
            <p className="mt-1 text-xs font-bold text-[#9B0910]">
              {fieldErrors.officialEmail}
            </p>
          ) : null}
        </div>

        {/* Contact mobile */}
        <div>
          <label htmlFor="contactMobile" className="block text-xs font-extrabold uppercase">
            Contact Mobile (Dial Code Supported) <span className="text-[#B52218]">*</span>
          </label>
          <input
            id="contactMobile"
            type="tel"
            required
            value={contactMobile}
            onChange={(e) => setContactMobile(e.target.value)}
            placeholder="+91 98XXXXXXXX"
            className="mt-1.5 min-h-11 w-full border-2 border-[#351912] bg-white px-3.5 py-2.5 text-sm text-[#351912]"
          />
          {fieldErrors.contactMobile ? (
            <p className="mt-1 text-xs font-bold text-[#9B0910]">
              {fieldErrors.contactMobile}
            </p>
          ) : null}
        </div>

        {/* Hotel city / supply destination */}
        <div>
          <label htmlFor="cityDestination" className="block text-xs font-extrabold uppercase">
            Hotel City / Supply Destination <span className="text-[#B52218]">*</span>
          </label>
          <input
            id="cityDestination"
            type="text"
            required
            value={cityDestination}
            onChange={(e) => setCityDestination(e.target.value)}
            placeholder="e.g. Udaipur, Jaipur, Goa"
            className="mt-1.5 min-h-11 w-full border-2 border-[#351912] bg-white px-3.5 py-2.5 text-sm text-[#351912]"
          />
          {fieldErrors.cityDestination ? (
            <p className="mt-1 text-xs font-bold text-[#9B0910]">
              {fieldErrors.cityDestination}
            </p>
          ) : null}
        </div>

        {/* Number of properties */}
        <div>
          <label htmlFor="propertyCount" className="block text-xs font-extrabold uppercase">
            No. of Properties (Optional)
          </label>
          <input
            id="propertyCount"
            type="number"
            min={1}
            max={1000}
            value={propertyCount}
            onChange={(e) => setPropertyCount(e.target.value)}
            placeholder="e.g. 3"
            className="mt-1.5 min-h-11 w-full border-2 border-[#351912] bg-white px-3.5 py-2.5 text-sm text-[#351912]"
          />
        </div>

        {/* Interested Categories */}
        <div className="sm:col-span-2">
          <span className="block text-xs font-extrabold uppercase">
            Interested Categories <span className="text-[#B52218]">*</span>
          </span>
          <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
            {ENQUIRY_CATEGORY_OPTIONS.map((cat) => {
              const checked = interestedCategories.includes(cat);
              return (
                <label
                  key={cat}
                  className={`flex min-h-11 cursor-pointer items-center gap-2 border-2 px-3 py-2 text-xs font-bold transition-colors ${
                    checked
                      ? "border-[#351912] bg-[#F5B51B] text-[#351912]"
                      : "border-[#351912]/35 bg-white text-[#351912] hover:border-[#351912]"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleCategory(cat)}
                    className="h-4 w-4 accent-[#B52218]"
                  />
                  <span>{cat}</span>
                </label>
              );
            })}
          </div>
          {fieldErrors.interestedCategories ? (
            <p className="mt-1 text-xs font-bold text-[#9B0910]">
              {fieldErrors.interestedCategories}
            </p>
          ) : null}
        </div>

        {/* Optional Product Labels / SKUs */}
        <div className="sm:col-span-2">
          <label htmlFor="skuText" className="block text-xs font-extrabold uppercase">
            Specific Product Names / SKUs (Optional)
          </label>
          <input
            id="skuText"
            type="text"
            value={skuText}
            onChange={(e) => setSkuText(e.target.value)}
            placeholder="e.g. Keri Besan Gatta Pickle, Ker Sangri Pickle, Moong Papad"
            className="mt-1.5 min-h-11 w-full border-2 border-[#351912] bg-white px-3.5 py-2.5 text-sm text-[#351912]"
          />
        </div>

        {/* Estimated monthly requirement */}
        <div>
          <label htmlFor="monthlyRequirement" className="block text-xs font-extrabold uppercase">
            Est. Monthly Requirement (Optional)
          </label>
          <input
            id="monthlyRequirement"
            type="text"
            value={monthlyRequirement}
            onChange={(e) => setMonthlyRequirement(e.target.value)}
            placeholder="e.g. 50 or Not decided"
            className="mt-1.5 min-h-11 w-full border-2 border-[#351912] bg-white px-3.5 py-2.5 text-sm text-[#351912]"
          />
        </div>

        <div>
          <label htmlFor="requirementUnit" className="block text-xs font-extrabold uppercase">
            Quantity Unit
          </label>
          <select
            id="requirementUnit"
            value={requirementUnit}
            onChange={(e) =>
              setRequirementUnit(e.target.value as (typeof REQUIREMENT_UNITS)[number])
            }
            className="mt-1.5 min-h-11 w-full border-2 border-[#351912] bg-white px-3.5 py-2.5 text-sm text-[#351912]"
          >
            {REQUIREMENT_UNITS.map((unit) => (
              <option key={unit} value={unit}>
                {unit}
              </option>
            ))}
          </select>
        </div>

        {/* Packaging / sampling / remarks */}
        <div className="sm:col-span-2">
          <label htmlFor="remarks" className="block text-xs font-extrabold uppercase">
            Packaging, Sampling or Kitchen Requirements (Optional)
          </label>
          <textarea
            id="remarks"
            rows={3}
            maxLength={1000}
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
            placeholder="Tell us about sample tasting requests, pack size preferences or dining service requirements..."
            className="mt-1.5 w-full border-2 border-[#351912] bg-white px-3.5 py-2.5 text-sm text-[#351912]"
          />
        </div>

        {/* Consent Checkbox */}
        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-[#573228]">
            <input
              type="checkbox"
              checked={consentAccepted}
              onChange={(e) => setConsentAccepted(e.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 accent-[#B52218]"
            />
            <span>
              I agree to allow <strong>{BUSINESS_INFO.legalFirm}</strong> (operator of{" "}
              <strong>{BUSINESS_INFO.brandName}</strong>) to store and use these business
              particulars to respond to this hospitality supply enquiry, as set out in our{" "}
              <Link href="/privacy" className="font-bold text-[#B52218] underline">
                Privacy Policy
              </Link>
              . <span className="text-[#B52218]">*</span>
            </span>
          </label>
          {fieldErrors.consentAccepted ? (
            <p className="mt-1 text-xs font-bold text-[#9B0910]">
              {fieldErrors.consentAccepted}
            </p>
          ) : null}
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="retro-shadow mt-6 flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 border-2 border-[#351912] bg-[#F5B51B] px-6 py-3.5 text-sm font-extrabold tracking-wider text-[#351912] uppercase transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Send className="h-4 w-4" />
        <span>{submitting ? "Submitting Enquiry..." : "Submit Hotel Supply Enquiry"}</span>
      </button>
    </form>
  );
}
