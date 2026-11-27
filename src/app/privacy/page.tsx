import React from "react";
import { BUSINESS_INFO } from "@/content/siteCopy";
import { buildRouteMetadata } from "@/content/seo";

export const metadata = buildRouteMetadata("/privacy");

export default function PrivacyPage() {
  return (
    <div className="bg-[#FFF1D6] px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-3xl border-2 border-[#351912] bg-white p-8 sm:p-10">
        <span className="text-xs font-extrabold tracking-widest text-[#B52218] uppercase">
          Policy Version {BUSINESS_INFO.privacyPolicyVersion}
        </span>
        <h1 className="font-display mt-3 text-3xl font-bold text-[#351912] sm:text-5xl">
          Privacy &amp; Enquiry Data Policy
        </h1>

        <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#573228]">
          <p>
            This website is operated by <strong>{BUSINESS_INFO.legalFirm}</strong> under the brand{" "}
            <strong>{BUSINESS_INFO.brandName}</strong>, located at {BUSINESS_INFO.officeAddress}.
          </p>
          <h2 className="font-display pt-2 text-2xl font-bold text-[#351912]">
            Information Collected in Supply Enquiries
          </h2>
          <p>
            When hospitality buyers submit a bulk-supply enquiry, we collect business contact
            particulars (hotel or group name, procurement contact name, role, official email,
            mobile number, destination city, product categories, optional SKUs, volume estimates and
            remarks), consent timestamp and technical source attribution strictly to respond to your
            enquiry and evaluate commercial supply requirements.
          </p>
          <h2 className="font-display pt-2 text-2xl font-bold text-[#351912]">
            Access, Retention &amp; Analytics
          </h2>
          <p>
            Enquiry records are accessible only to authorised staff at{" "}
            {BUSINESS_INFO.legalFirm} and are retained only for legitimate B2B correspondence and
            procurement follow-up. No personal data is sent in analytics event parameters.
          </p>
          <p>
            To request correction or deletion of enquiry details, contact{" "}
            <a
              href={BUSINESS_INFO.email.href}
              className="font-bold text-[#B52218] underline"
            >
              {BUSINESS_INFO.email.display}
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
