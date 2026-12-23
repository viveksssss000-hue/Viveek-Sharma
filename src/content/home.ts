/**
 * Home page copy.
 *
 * Main reader: the owner or partner of a US CPA or accounting firm. The page
 * says one thing: we are the firm's outsourced accounting partner. The firm
 * sends the work, our team does it, our team lead reviews it, and the firm
 * does the final review and keeps the client relationship.
 *
 * Dedicated staff is a secondary option. It gets one line near the bottom of
 * this page and nothing else.
 *
 * Two sections are gated behind a "confirmed" flag because the site must never
 * ship invented people or invented testimonials: `staffProfilesConfirmed` and
 * `testimonials`. Both default to the honest fallback until the client
 * supplies real material.
 */

import { site, terms } from "@/lib/site";
import { staffSettings, testimonialSettings } from "@/lib/settings";
import { routes } from "@/content/global";

/* --- Section 1: Hero ------------------------------------------------ */

export const hero = {
  eyebrow: "For US CPA and accounting firms",
  /** Rendered as two sentences; the second carries the marker highlight. */
  h1Lead: "Your outsourced accounting partner.",
  h1Accent: "You send the work, we get it done.",
  /** Sits directly under the H1. */
  lead: "We do bookkeeping and accounting work for US CPA firms, inside your software. You review it and keep the client relationship.",
  reassurance: "The pilot is real work on your real clients. No card and no commitment.",
  image: {
    /** Null until a real photograph is uploaded through /admin. Stock
     *  photography is not allowed, so there is no stand-in to fall back to. */
    src: site.heroImage,
    alt: "Two tryACOwork bookkeepers reviewing a bank reconciliation together at their desk in India.",
    width: 1600,
    height: 1100,
    placeholderNote:
      "Hero, 1600x1100: two tryACOwork bookkeepers at a desk, daylight, one pointing at a screen showing a reconciliation. Warm, unposed.",
  },
} as const;

/* --- Section 1b: How the partnership works -------------------------- */

export const partnership = {
  eyebrow: "Send us the work",
  h2: "How the partnership works",
  intro:
    "You stay in charge of your clients. We take the bookkeeping and accounting work off your firm’s plate.",
  steps: [
    {
      title: "You send the work.",
      body: "Send us your clients’ monthly books, overflow work or cleanups. You choose which clients and which tasks.",
      icon: "clipboard",
    },
    {
      title: "Our team does it and our team lead reviews it.",
      body: "We work inside your software and follow your process. Our team lead checks the work before it comes back to you.",
      icon: "shield",
    },
    {
      title: "You review it and deliver it to your client.",
      body: "The final review and sign-off stay with your firm. So does the client relationship.",
      icon: "check",
    },
  ],
  link: {
    label: "See the work CPA firms can send us",
    href: routes.servicesForFirms,
  },
} as const;

/* --- Section 2: The problem ------------------------------------------ *
 * The three statistics are verified and their attributions MUST stay on the
 * page. An unattributed statistic is worse than none.                    */

export const problem = {
  h2: "You do not have a work problem. You have a people problem.",
  intro: "Three problems many accounting firms face.",
  columns: [
    {
      quote: "Turning away good clients",
      body: "The work is profitable. There is just nobody free to do it.",
      sources: [],
    },
    {
      quote: "Good staff are hard to find and keep",
      body: "More than 300,000 US accountants and auditors left their jobs in two years, a 17 percent decline. Finding qualified staff is the number one issue reported by CPA firms of almost every size.",
      sources: [
        "Wall Street Journal, December 2022",
        "AICPA PCPS CPA Firm Top Issues Survey, 2024",
      ],
    },
    {
      quote: "January to April overloads the team",
      body: "The bookkeeping backlog does not stop for tax season. It piles up behind it, and the review work lands on you at 10pm.",
      sources: [],
    },
  ],
  closing: {
    body: "Many firms already send work offshore. About a quarter of firms do it today, and another 12 percent plan to start. The question is who you would trust with it.",
    source:
      "AICPA 2023 National MAP Survey, cited in Journal of Accountancy, November 2024",
  },
} as const;

/* --- Section 3: Getting started ------------------------------------- */

export const threeSteps = {
  h2: "Getting started takes three steps.",
  steps: [
    {
      title: "Tell us what you need",
      body: "A 20-minute call about your clients, your software and the work you want to send. We will tell you honestly if we are the right fit.",
      icon: "search",
    },
    {
      title: "We put it in writing",
      body: "You get a written scope and quote. It says what we will do, what it costs and where our work stops.",
      icon: "clipboard",
    },
    {
      title: "We start with a few clients",
      body: "Our team does the work and our team lead reviews it. You approve it, and then we add more clients.",
      icon: "check",
    },
  ],
  link: {
    label: "See how our partnership works, step by step",
    href: routes.howItWorks,
  },
} as const;

/* --- Section 5: The people behind the work -------------------------- *
 * MUST NOT ship fictional people. While `staffProfilesConfirmed` is false
 * the page renders `standard` instead: one honest card about the standard
 * our team meets.                                                       */

export const staffProfilesConfirmed = staffSettings.confirmed;

export const staff = {
  h2: "The team behind your work.",
  /** Used while `staffProfilesConfirmed` is true. */
  intro:
    "Everyone on our team is a commerce graduate who worked on US books before joining us. They are our employees, on our payroll, in our office. Here are some of them.",
  /** Used while there are no confirmed profiles to show. */
  introFallback:
    "The work is done by our own employees in our own office. We do not pass it to freelancers or to another company.",
  buttonLabel: "Start with a free 10-hour pilot",

  /**
   * Real team members only, supplied through /admin. Example profiles are
   * deliberately NOT seeded here: an example person in a data file is one
   * careless flag away from being published.
   */
  profiles: staffSettings.profiles,

  /** Shown until real profiles exist. Describes the standard, invents nobody. */
  standard: {
    h4: "The standard everyone on our team meets",
    points: [
      "A commerce graduate, B.Com or M.Com, who worked on US books before joining us.",
      "Our own employee, on our payroll, in our office. Not a freelancer and not a subcontractor.",
      "Works under a senior team lead who reviews the work before it reaches you.",
      "Certified in the software your clients use, or trained on it during setup at no charge.",
      "Bound by a signed confidentiality agreement covering your firm and your clients.",
    ],
  },
} as const;

/* --- Section 6: The work we do -------------------------------------- */

export const dayOneWork = {
  h2: "The work you can send us.",
  columns: [
    [
      "Bank and credit card reconciliations",
      "Transaction categorization and coding",
      "Accounts payable: bill entry, coding, payment runs",
      "Accounts receivable: invoicing, statements, collections follow-up",
      "Payroll journal entries from ADP, Gusto or Paychex reports",
    ],
    [
      "Month-end close checklists and supporting schedules",
      "Prepaid, accrual, depreciation and amortization schedules",
      "Sales tax reconciliations and filing preparation",
      "Cleanup and catch-up work on neglected books",
      "Financial statement preparation for your review",
      "1099 preparation and vendor record maintenance",
    ],
  ],
  /** [CONFIRM] Delete any package the team has not actually worked in. */
  closing:
    "Software our team works in: QuickBooks Online, QuickBooks Desktop, Xero, Sage Intacct, NetSuite, Bill.com, Dext, Hubdoc, Gusto, ADP, Paychex. If you use something else, we will learn it during setup at no charge.",
} as const;

/* --- Section 7: Security, in plain English -------------------------- *
 * The one dark band on the page. No certification badges anywhere. Every
 * clause in column 2 is a factual claim that must be true or deleted.    */

export const securityBand = {
  h2: "Your clients’ data never leaves your systems.",
  columns: [
    {
      h4: "We work inside your software",
      body: "Our team logs into your QuickBooks, your Xero and your document portal. Each person has their own named account and their own credentials. Nothing is copied to our servers.",
    },
    {
      h4: "Nothing is downloaded, nothing is carried out",
      body: "Work happens on company machines in a locked office. USB ports are disabled, local downloads are blocked, personal phones stay out of the work area, and access is logged.",
    },
    {
      h4: "Everyone is checked and bound",
      body: "Background and reference checks before anyone joins, a signed confidentiality agreement covering your firm and your clients, annual security training, and access only to the clients you assign.",
    },
  ],
  link: {
    label:
      "Read how access, agreements and your professional obligations work",
    href: routes.security,
  },
} as const;

/* --- Section 9: Testimonials ---------------------------------------- *
 * CLIENT TO SUPPLY. Only real, attributed quotes with written permission
 * may appear. While this array is empty the whole section is omitted from
 * the page rather than filled with a placeholder.                        */

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  firm: string;
  state: string;
  /** Either the real photograph or no photograph at all. Never a stock one. */
  photo: string | null;
};

export const testimonialsHeading = "What firm owners say.";
export const testimonials: Testimonial[] = testimonialSettings.map((entry) => ({
  ...entry,
  photo: entry.photo?.trim() ? entry.photo : null,
}));

/* --- Section 10: FAQ ------------------------------------------------- *
 * The objections that stop a booking. Phrased the way people search, because
 * this block carries FAQPage structured data.                             */

export const faqHeading = "The questions everyone asks.";

export const faqs = [
  {
    q: "How is this different from using a freelancer?",
    a: "A freelancer works alone. With us, a team does the work and a team lead checks it before it reaches you. Our people are full-time employees in our own office, and they are covered by our confidentiality agreements. If someone is unwell or on leave, we cover the work.",
  },
  {
    q: "What if we are not happy with the work?",
    a: `Tell us and we will correct it. You can also ask us to change who works on your clients, at no cost. If it is still not right, you can stop with ${terms.noticeDays} days notice. The free 10-hour pilot lets you see our work before you commit to anything.`,
  },
  {
    q: "Do I have to tell my clients?",
    a: "For bookkeeping work, the AICPA Code of Professional Conduct expects you to inform clients that a third-party service provider may be used, and to take reasonable steps to protect their confidential information. Most firms handle this with a single sentence in their engagement letter. We give you suggested wording on our security page, and our team is bound by confidentiality agreements that cover your clients directly. Please confirm your own position with your professional adviser. Note that tax return preparation has stricter rules: the regulations under IRC Section 7216 require signed client consent, in IRS-prescribed wording for individual Form 1040 returns, before tax return information goes to a preparer outside the United States. We do not prepare tax returns. But if your firm also prepares a client’s tax return, Section 7216 may require that client’s signed consent before you share their information with us in India. Please check this with your adviser before you send us work.",
  },
  {
    q: "Will you contact our clients?",
    a: "No, unless you ask us to and arrange it with them first. The client relationship is yours. We will never approach your clients to work with us directly.",
  },
  {
    q: "What hours does your team work?",
    a: "Our team in India works an evening shift that overlaps your morning, roughly 7:00am to 11:00am Eastern. You can talk to us at the start of your day and find finished work the next morning. Full US-hours coverage is available. It is quoted separately because it is a night shift in India.",
  },
  {
    q: "How good is your team’s English?",
    a: "Our team works in English all day, and we check every person’s English before they join. The pilot gives you two weeks of real written communication, so you can judge for yourself.",
  },
  {
    q: "Who reviews the work?",
    a: "Two people. A senior team lead on our side checks the work before it reaches you, and then you review and sign off. The professional responsibility for the work your firm issues stays with your firm. Any provider who tells you something different is telling you something that is not true.",
  },
  {
    q: "What is the minimum commitment?",
    a: `One month, and ${terms.noticeDays} days notice to stop. There is no annual contract, no setup fee and no exit fee.`,
  },
  {
    q: "How soon can you start?",
    a: "Usually 10 to 14 calendar days from the first call. In that time we agree the scope in writing, set up software access and write down your process with you.",
  },
  {
    q: "Where exactly are you based?",
    a: `${site.officeCity}, India, in our own access-controlled office. We are happy to walk you through it on video, and you are welcome to visit.`,
  },
  {
    // The question stays phrased the way people search. Do not lengthen it.
    // The phrase "audit support" MUST NOT appear here or in the structured
    // data generated from it.
    q: "Do you do tax returns?",
    a: "No. We do not prepare or review tax returns of any kind. We also do not sign off on anything or reach an accounting conclusion for you. That is your firm’s work and it stays there. The full list of what we do not do is on our page for CPA firms.",
  },
] as const;

/* --- The one line about dedicated staff ------------------------------ */

export const dedicatedLine = {
  text: "Need someone who works only for your firm?",
  linkLabel: "We can arrange that too.",
  href: routes.staffing,
} as const;
