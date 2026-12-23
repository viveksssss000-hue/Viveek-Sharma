/**
 * The Services page. URL: /bookkeeping-and-accounting-services
 *
 * Written for CPA and accounting firms first. A business that is not an
 * accounting firm gets one short section near the end. Dedicated staff is not
 * pitched here.
 *
 * House style: plain hyphens, American spelling, no exclamation marks, no
 * published prices. The word "audit" may appear ONLY inside the approved
 * phrase "including audit opinions" (qa.mjs APPROVED_AUDIT_CONTEXTS).
 */

import { microcopy, routes } from "@/content/global";

export const header = {
  eyebrow: "Our services",
  h1: "Bookkeeping and accounting work, done by our team.",
  intro:
    "For US CPA and accounting firms. You send us your clients’ work. Our team does it in your software, our team lead reviews it, and we return it for your final review.",
} as const;

/* --- The work, in two columns ------------------------------------- */

export const whatWeRun = {
  h2: "The work we take on.",
  columns: [
    [
      "Transaction coding, in your client’s ledger",
      "Bank and credit card reconciliations",
      "Bills entered and payments prepared for approval",
      "Invoices raised and receivables tracked",
      "Payroll entries from your client’s payroll provider",
      "Anything unclear flagged the same day, not at month-end",
    ],
    [
      "A close checklist, run the same way every month",
      "Accruals, prepaids and fixed-asset schedules",
      "Balance sheet reconciliations",
      "Draft financial statements",
      "A plain-English summary of what moved and why",
      "Cleanups and catch-ups, estimated in hours before we start",
    ],
  ],
  closing:
    "Do you need something that is not on this list? Ask on the call. If it is bookkeeping or accounting work we can do well, we will quote it. If it is not, we will say so.",
} as const;

/* --- How an engagement works --------------------------------------- */

export const engagement = {
  h2: "How we work with your firm.",
  steps: [
    {
      title: "A 20-minute call",
      body: "You tell us about your clients, your software and the work you want to send. We will tell you honestly if we are the right fit.",
    },
    {
      title: "A written scope and quote",
      body: "It says what we will do, what it costs and where our work stops. You see it before you commit to anything. Nothing changes without your written approval.",
    },
    {
      title: "Our team does the work, you review it",
      body: "Our team lead checks everything before it reaches you. The final review, the sign-off and the client relationship stay with your firm.",
    },
  ],
} as const;

/* --- The line we do not cross --------------------------------------- */

export const boundariesNote = {
  h2: "Where our work stops.",
  body: "We do not prepare or sign tax returns, reach accounting conclusions on your behalf, or give opinions of any kind - including audit opinions. We do not contact your clients unless you arrange it. We prepare the work. You review it and own it.",
} as const;

/* --- The firm cross-link -------------------------------------------- */

export const forFirms = {
  h2: "See how this works for CPA firms.",
  body: "Our page for CPA firms has the full task list, the software we work in, what we do not do, and how to tell if we are a good fit for your firm.",
  link: {
    label: "Outsourced accounting for CPA firms",
    href: routes.servicesForFirms,
  },
} as const;

/* --- Businesses that are not accounting firms ----------------------- */

export const forBusinesses = {
  h2: "Run a business, not an accounting firm? We can help you too.",
  body: "Our team can do your bookkeeping and monthly close in your own software, and return it for your review. The call, the written quote and the 30 days notice work the same way.",
  link: {
    label: microcopy.bookCall,
    href: routes.bookACall,
  },
} as const;
