/**
 * The Dedicated Staff page - the SECONDARY option.
 *
 * Our main service is outsourced accounting for firms. This page is for the
 * firm that asks for a person who works only for it. That person stays on OUR
 * payroll, and every claim here must stay true to that.
 *
 * This is the only page that talks about profiles, interviews, the practice
 * week and replacing a person. That copy moved here from /how-it-works.
 */

import { microcopy } from "@/content/global";
import { terms } from "@/lib/site";

export const header = {
  eyebrow: "Dedicated staff",
  h1: "Hire a dedicated accounting professional through us.",
  note: "Our main service is outsourced accounting for firms. If you need someone who works only for you, this is how it works.",
  intro:
    "You get an experienced person who works in your software, follows your process and takes direction from you. We carry the employment, the equipment and the cover.",
} as const;

/* --- What dedicated means ------------------------------------------ */

export const dedicated = {
  h2: "What dedicated actually means.",
  items: [
    "They work only for you - never shared across other clients",
    "Your hours overlap, your tools, your way of doing things",
    "On our payroll: salary, taxes and benefits are ours to handle",
    "A laptop, a second monitor and a desk in our secure office",
    "A team lead who oversees their work behind the scenes",
    "Paid leave and absence cover arranged by us, not by you",
    "A free replacement if the fit is wrong - no charge, no argument",
  ],
  closing: `${terms.noticeDays} days notice to end, any time, with no exit fee.`,
} as const;

/* --- The path from call to live work -------------------------------- */

export const path = {
  h2: "From first call to live work.",
  steps: [
    {
      title: "Tell us what you need",
      body: "A 20-minute call about the role, the software and the hours you want covered.",
    },
    {
      title: "Meet two or three candidates",
      body: "Within three business days we send you profiles: name, experience, certifications, software, a work sample and a short video introduction. You interview the ones you like, by video, and you choose. Allow about an hour. If none of them are right, we go again at no cost and no obligation.",
    },
    {
      title: "Setup and a practice week, on us",
      body: "We write your process document with you, and you create a named user account for your person. They then spend a week on sample or historical files, and their team lead reviews everything. You do not pay for that week. At the end you get a written note on what was easy, what was unclear and what they want to confirm with you.",
    },
    {
      title: "Live, with your review",
      body: "They start with two or three clients and add more each week. Their team lead reviews the work before it reaches you, and you review and sign off. Billing starts on the first day of live work, not before.",
    },
  ],
} as const;

/* --- What it costs, for dedicated staff only ------------------------ */

export const staffingScope = {
  h2: "What it costs, and how we agree it.",
  intro:
    "We do not publish a rate card. The price depends on the role, the experience and the hours you need. We put it in writing after a short call, before you commit to anything.",
  includedHeading: "Included with every dedicated person, at no extra cost:",
  included: [
    "Salary, taxes and benefits",
    "A laptop and a second monitor",
    "A desk in a secure, access-controlled office",
    "Power and internet backup",
    "A team lead who oversees their work",
    "Ongoing US GAAP and software training",
    "A free replacement if the fit is wrong",
    `${terms.noticeDays} days notice to cancel, any time`,
  ],
  notIncludedHeading: "Not included, and we will not pretend otherwise:",
  notIncluded: [
    "Software licences stay in your name, because the books should live in your systems, not ours",
    "Work we are not qualified or authorised to sign off on, including audit opinions",
    "Hours above the ones agreed, which are quoted in advance and billed only with your written approval",
    "Full US-hours coverage from 9am to 5pm Eastern, which is a night shift in India and is quoted separately",
  ],
  buttonLabel: microcopy.startPilot,
  linkLabel: null,
} as const;

/* --- Commitments and the replacement guarantee ---------------------- *
 * Published promises, moved from /how-it-works. Do not change a figure
 * without checking the team can meet it.                                */

export const guarantee = {
  h2: "If the fit is wrong, we fix it - not you.",
  paragraphs: [
    "You can ask for a different person at any time, for any reason, including one you would rather not explain. There is no charge and no argument.",
    "Your process document already exists, so a replacement starts from your written process and not from nothing. We do not bill you for their ramp-up time, and their team lead reviews their work more closely for the first month.",
  ],
  commitmentsHeading: "What we commit to:",
  commitments: [
    "Candidate profiles sent within 3 business days of the first call",
    "Live work starts within 8 business days of you choosing a person",
    "A replacement in place within 10 business days of your request",
    "The practice week and any replacement ramp-up are not billed",
    "If it is not working during the practice week, tell us and we stop. You have not been billed anything at that point",
  ],
} as const;

/* --- The line we hold ------------------------------------------------ */

export const boundary = {
  h2: "One line we hold.",
  body: "Your dedicated person prepares; you review and own. They do not sign off on anything, reach conclusions on your behalf, or speak to your clients unless you set that up deliberately.",
} as const;
