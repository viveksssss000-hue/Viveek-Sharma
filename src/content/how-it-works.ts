/**
 * How It Works page copy. URL: /how-it-works
 *
 * How the partnership with a CPA firm works, from the first call to regular
 * work. Everything about profiles, interviews, the practice week and replacing
 * a person belongs to dedicated staff and lives in content/staffing.ts.
 *
 * The service commitments are published promises. Do not add or change one
 * without checking the team can meet it.
 */

import { terms } from "@/lib/site";
import { routes } from "@/content/global";

export const header = {
  h1: "From first call to finished work in about two weeks.",
  intro:
    "You send us your clients’ bookkeeping and accounting work. Our team does it, our team lead reviews it, and you do the final review. Here is how we get there, and how much of your time each step needs.",
} as const;

/* --- The four steps ------------------------------------------------- */

export const stages = [
  {
    number: 1,
    title: "A 20-minute call",
    days: "Day 0",
    yourTime: "20 minutes of your time",
    body: "You tell us about your clients, your software and the work you want to send. We tell you honestly if we are a fit. If we are not, we say so on this call and you have lost 20 minutes.",
  },
  {
    number: 2,
    title: "A written scope and quote",
    days: "Week 1",
    yourTime: null,
    body: "We put it in writing: the work we will do, what it costs and where our work stops. The quote is based on the number of clients, the volume and the hours. Nothing starts until you approve it.",
  },
  {
    number: 3,
    title: "Setup",
    days: "Week 2",
    yourTime: "About 90 minutes of your time",
    body: "You give our team access to your software. Each person gets their own named account, at the access level you choose. We also write down your process with you, in one or two short sessions. It covers your close checklist, your naming rules and how you want questions asked. You review it and approve it.",
  },
  {
    number: 4,
    title: "We start with a few clients",
    days: "After about two weeks",
    yourTime: null,
    body: "We usually begin with two or three clients. Our team does the work and our team lead reviews it. You check it and approve it. Then we add more clients, at the pace you want.",
  },
] as const;

/* --- What we need from the firm ------------------------------------- */

export const whatWeNeed = {
  h2: "What we need from you: about two hours in the first two weeks.",
  items: [
    "A 20-minute call to start.",
    "One or two short sessions to write down your process, roughly 90 minutes in total.",
    "Named user accounts in your systems, created by you, at the access level you choose.",
    "One contact at your firm our team can ask questions. This is usually you at first, then whoever is reviewing.",
    "A decision on which clients go first.",
  ],
  closing:
    "After the first two weeks, most of your time goes on your normal review, plus answering our questions.",
} as const;

/* --- The weekly rhythm ---------------------------------------------- */

export const rhythm = {
  h2: "How the week actually runs.",
  items: [
    "Every working day: our team posts a short end-of-day note in the channel you choose. It can be Slack, Teams, email or your practice management tool. It lists what is done, what is in progress and any question that needs you.",
    "Questions never sit silently. If something blocks the work, we ask the same day, in writing, in one place. You can answer in a batch.",
    "Once a week: a 15-minute video call with you, or a written update if you prefer. You can change this at any time.",
    "Once a month: our team lead sends you a one-page summary. It shows clients closed on time, exceptions found, hours used and anything we think you should know.",
    "Anything urgent: you have the team lead’s direct WhatsApp and email. You do not go through a ticket system.",
  ],
  link: { label: "How access and security work", href: routes.security },
} as const;

/* --- Service commitments -------------------------------------------- */

export const commitments = {
  h2: "What we commit to.",
  rows: [
    { what: "Reply to any question from you", when: "Within 4 working hours, in your business day" },
    { what: "Month-end close delivered for review", when: "By the date agreed in your process document" },
    { what: "Team lead review", when: "Before any work reaches you" },
    { what: "Access we no longer need", when: "Removed within one business day of the work ending" },
    { what: "Notice to cancel", when: `${terms.noticeDays} days, any time, no exit fee` },
  ],
  note: "If we miss one of these, tell us and we will credit the affected days. We would rather publish these commitments and be held to them than write “fast turnaround” and hope you do not ask.",
} as const;

/* --- When something is not right ------------------------------------ */

export const guarantee = {
  h2: "If something is not right, we fix it.",
  paragraphs: [
    "Tell us what is wrong and we will correct it. You have a direct line to the team lead.",
    "You can also ask us to change who works on your clients, at any time and for any reason. There is no charge, and we do not bill you for the time it takes a new person to learn your process.",
    "This is why we write your process down at the start. The work follows your process, so it does not depend on any one person.",
  ],
} as const;

/* --- FAQ for this page ---------------------------------------------- */

export const faqHeading = "Questions about the process.";

export const faqs = [
  {
    q: "Do we have to give you access to all our clients?",
    a: "No. You assign clients one at a time, and access is granted per client. Most firms should start with two or three and add more over the first month.",
  },
  {
    q: "What if we want to start slowly?",
    a: "That is fine. Start with the free 10-hour pilot. Then send us one or two clients, and add more when you are ready.",
  },
  {
    q: "Can we speak to the people doing the work?",
    a: "Yes, directly, every day. The team lead is there to check quality and to help when something goes wrong. They do not stand between you and the team.",
  },
  {
    q: "What if it is not working?",
    a: `Tell us early and we will try to fix it. If it is still not right, you can stop with ${terms.noticeDays} days notice and no exit fee. We remove our access and the finished work stays in your systems.`,
  },
] as const;
