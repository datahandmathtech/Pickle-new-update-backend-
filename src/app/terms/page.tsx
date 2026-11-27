import React from "react";
import { BUSINESS_INFO } from "@/content/siteCopy";
import { buildRouteMetadata } from "@/content/seo";

export const metadata = buildRouteMetadata("/terms");

export default function TermsPage() {
  return (
    <div className="bg-[#FFF1D6] px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-3xl border-2 border-[#351912] bg-white p-8 sm:p-10">
        <span className="text-xs font-extrabold tracking-widest text-[#B52218] uppercase">
          Hospitality B2B Website Terms
        </span>
        <h1 className="font-display mt-3 text-3xl font-bold text-[#351912] sm:text-5xl">
          Website Terms of Use
        </h1>

        <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#573228]">
          <p>
            This website provides product category information and a hospitality procurement enquiry
            channel for <strong>{BUSINESS_INFO.brandName}</strong>, operated by{" "}
            <strong>{BUSINESS_INFO.legalFirm}</strong> ({BUSINESS_INFO.officeAddress}).
          </p>
          <h2 className="font-display pt-2 text-2xl font-bold text-[#351912]">
            No Online Retail Checkout or Binding Commercial Offer
          </h2>
          <p>
            Submitting an enquiry through this website does not constitute a confirmed order, binding
            pricing offer, guaranteed stock commitment or delivery guarantee. All product
            availability, seasonal status, packaging formats, minimum order quantities, freight
            terms and prices are confirmed individually in writing by {BUSINESS_INFO.legalFirm}.
          </p>
          <h2 className="font-display pt-2 text-2xl font-bold text-[#351912]">
            Business Particulars
          </h2>
          <p>
            FSSAI Licence No.: {BUSINESS_INFO.fssaiLicence} &middot; GSTIN: {BUSINESS_INFO.gstin}.
            Enquiries may be addressed to {BUSINESS_INFO.email.display}.
          </p>
        </div>
      </div>
    </div>
  );
}
