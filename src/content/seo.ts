/**
 * Title tags and meta descriptions (spec 10.2), used exactly as written.
 * Titles sit within the 60-character display limit where possible;
 * descriptions are 150 to 158 characters. Both are written to be clicked.
 *
 * Every page has a unique title and a unique description. Duplicates are a
 * common and damaging error, so `assertUniqueMeta` below fails the build if
 * two pages ever collide.
 */

import { routes } from "@/content/global";

type Meta = { title: string; description: string; noindex?: boolean };

export const meta: Record<string, Meta> = {
  [routes.home]: {
    title: "Outsourced Accounting Partner for CPA Firms | tryACOwork",
    description:
      "Send us your clients’ bookkeeping and accounting work. Our team does it in your software and returns it for your review. Start with a free 10-hour pilot.",
  },
  [routes.services]: {
    title: "Bookkeeping and Accounting Services | tryACOwork",
    description:
      "Bookkeeping and accounting work for US CPA firms, done by our team: reconciliations, payables, receivables, month-end close and cleanups, returned for your review.",
  },
  [routes.servicesForFirms]: {
    title: "Outsourced Accounting for CPA Firms | tryACOwork",
    description:
      "The accounting team behind your CPA firm. Send us monthly client books, busy season overflow or cleanups. We work in your software and you stay in charge.",
  },
  [routes.staffing]: {
    title: "Hire Dedicated Accounting Staff | tryACOwork",
    description:
      "An experienced accounting professional who works only for you, on our payroll - your software, your hours, with equipment, cover and a free replacement included.",
  },
  [routes.howItWorks]: {
    title: "How Our Partnership Works | tryACOwork",
    description:
      "From first call to finished work in about two weeks. See the four steps, how much of your time we need, and what we commit to in writing.",
  },
  [routes.security]: {
    title: "Is Offshore Bookkeeping Safe? Our Security Controls",
    description:
      "How we protect your clients’ data: your systems only, named accounts, no downloads, signed confidentiality terms. Plus engagement letter wording.",
  },
  [routes.about]: {
    title: "About tryACOwork | Accounting Partner for US Firms",
    description:
      "An outsourced accounting partner for US CPA and accounting firms. Who runs it, what we believe, how we build our team and where we are based.",
  },
  [routes.freePilot]: {
    title: "Free 10-Hour Bookkeeping Pilot for CPA Firms",
    description:
      "Try us on real client work for 10 hours, free. No card, no commitment. See the two-week plan and request a slot.",
  },
  [routes.bookACall]: {
    title: "Book a 20-Minute Call | tryACOwork",
    description:
      "A short video call about your firm, your software and the work you want to send us. An honest answer either way, and a quote in writing.",
  },
  [routes.blog]: {
    title: "Resources for Accounting Firm Owners | tryACOwork",
    description:
      "Practical writing on offshoring bookkeeping: what it costs, how to manage it, what goes wrong and how to avoid it.",
  },
  [routes.privacy]: {
    title: "Privacy Policy | tryACOwork",
    description:
      "How tryACOwork collects, uses and protects the information you give us through this website.",
  },
  [routes.terms]: {
    title: "Terms of Service | tryACOwork",
    description: "The terms that apply to your use of the tryACOwork website.",
  },
  [routes.thankYou]: {
    title: "Thank you | tryACOwork",
    description: "Your request is with us. We will reply within one business day.",
    noindex: true,
  },
  [routes.thankYouRequest]: {
    title: "Request received | tryACOwork",
    description:
      "Your note is with us. A person will reply with times for the call, usually within a few hours.",
    noindex: true,
  },
  [routes.thankYouCall]: {
    title: "Your call is booked | tryACOwork",
    description: "Your 20-minute call is booked. Here is what happens next.",
    noindex: true,
  },
  "/404": {
    title: "Page not found | tryACOwork",
    description: "That page has moved, or never existed.",
    noindex: true,
  },
};

/** Fails the build if two pages ever share a title or a description. */
function assertUniqueMeta() {
  for (const field of ["title", "description"] as const) {
    const seen = new Map<string, string>();
    for (const [path, m] of Object.entries(meta)) {
      const value = m[field];
      const first = seen.get(value);
      if (first) {
        throw new Error(
          `Duplicate ${field} on "${first}" and "${path}": ${value}`
        );
      }
      seen.set(value, path);
    }
  }
}
assertUniqueMeta();

/** Primary keyword per page (spec 10.1). One page per phrase - never target
 *  the same phrase twice or the two pages compete with each other. */
export const keywords: Record<string, string> = {
  [routes.home]: "outsourced accounting partner for CPA firms",
  [routes.services]: "bookkeeping and accounting services",
  [routes.servicesForFirms]: "outsourced accounting for CPA firms",
  [routes.staffing]: "hire dedicated offshore accounting staff",
  [routes.howItWorks]: "how outsourced accounting works for CPA firms",
  [routes.security]: "is offshore bookkeeping safe for CPA firms",
  [routes.about]: "about tryACOwork",
  [routes.freePilot]: "free bookkeeping pilot for CPA firms",
};
