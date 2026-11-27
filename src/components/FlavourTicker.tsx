import React from "react";
import { SITE_COPY } from "@/content/siteCopy";

export function FlavourTicker() {
  const items = SITE_COPY.flavourTicker;
  return (
    <div
      aria-label="Flavour manifesto ticker"
      className="overflow-hidden border-y-2 border-[#351912] bg-[#F5B51B] py-3 text-[#351912]"
    >
      <div className="animate-retro-ticker items-center gap-8">
        {[...items, ...items, ...items].map((label, idx) => (
          <span
            key={idx}
            className="flex items-center gap-8 text-xs font-extrabold tracking-[0.2em] uppercase sm:text-sm"
          >
            <span>{label}</span>
            <span className="text-[#9B0910]" aria-hidden="true">
              ✳
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
