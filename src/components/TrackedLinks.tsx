"use client";

import React from "react";
import { trackEvent } from "@/lib/analytics";

interface TrackedPhoneLinkProps {
  href: string;
  label: string;
  location: string;
  className?: string;
}

export function TrackedPhoneLink({
  href,
  label,
  location,
  className,
}: TrackedPhoneLinkProps) {
  return (
    <a
      href={href}
      onClick={() => trackEvent("click_call", { phone_location: location })}
      className={className}
    >
      {label}
    </a>
  );
}

interface TrackedEmailLinkProps {
  href: string;
  label: string;
  location: string;
  className?: string;
}

export function TrackedEmailLink({
  href,
  label,
  location,
  className,
}: TrackedEmailLinkProps) {
  return (
    <a
      href={href}
      onClick={() => trackEvent("click_email", { email_location: location })}
      className={className}
    >
      {label}
    </a>
  );
}
