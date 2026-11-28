import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { ConversionTracker } from "@/components/analytics/ConversionTracker";
import { Section } from "@/components/sections/Section";
import { ArrowRightIcon } from "@/components/ui/icons";
import { routes, thankYouRequest } from "@/content/global";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata(routes.thankYouRequest);

/**
 * /thank-you-request - after the booking-page contact form (28 November).
 *
 * The visitor is promised a personal reply with times, not a calendar
 * confirmation - nothing was booked yet, so this page must not say "you are
 * booked" the way /thank-you-call does. Fires call_requested. Noindex.
 */
export default function ThankYouRequestPage() {
  return (
    <Section tone="paper" width="wide">
      <Suspense fallback={null}>
        <ConversionTracker event="call_requested" />
      </Suspense>

      <h1>{thankYouRequest.h1}</h1>
      <p className="mt-6 measure text-lead text-ink-muted">
        {thankYouRequest.body1}
      </p>
      <p className="mt-4 measure text-body">{thankYouRequest.body2}</p>

      <p className="mt-10">
        <Link
          href={routes.home}
          className="group inline-flex min-h-11 items-center gap-2 text-fern underline decoration-2 underline-offset-4 hover:decoration-[3px]"
        >
          {thankYouRequest.linkLabel}
          <ArrowRightIcon
            size={18}
            className="transition-transform duration-150 group-hover:translate-x-1"
          />
        </Link>
      </p>
    </Section>
  );
}
