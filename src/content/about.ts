/**
 * About page copy (spec 7.5). URL: /about
 *
 * The page's job: make the buyer feel she knows who she is dealing with. In a
 * market of anonymous offshore providers with stock photography, a real founder
 * with a real face and a real reason for starting the firm is a competitive
 * advantage. This page should read like a person wrote it, because a person did.
 *
 * WHY PART OF THIS PAGE IS DELIBERATELY EMPTY (spec 7.5.1):
 * The founder story cannot be written by anyone other than the founder, and a
 * generic version would defeat the purpose of the page. It stays empty until
 * the founder writes it in /admin. The page renders the brief in its place and
 * the handover script lists it - but this page should not go live like that.
 */

import { aboutSettings } from "@/lib/settings";
import { site } from "@/lib/site";
import { routes } from "@/content/global";

export const header = {
  h1: "An accounting partner for US firms.",
  intro:
    "US accounting firms have more work than people. There are excellent accountants in India who want to do that work properly. We bring the two together. Firms send us the work, our team does it, and the firm keeps the final review and the client.",
} as const;

/* --- Why we started ---------------------------------------------- *
 * 150 to 250 words in the founder's own voice, answering three things: what they
 * did before this, the specific moment or observation that led to starting
 * tryACOwork, and what they think most offshore providers get wrong. Specific
 * beats polished.                                                       */

export const whyWeStarted = {
  h2: "Why we started",
  founderStory: aboutSettings.founderStory,
  brief: [
    "What they did before this.",
    "The specific moment or observation that led to starting tryACOwork.",
    "What they think most offshore providers get wrong.",
  ],
} as const;

/* --- What we believe --------------------------------------------- */

export const beliefs = {
  h2: "What we believe",
  items: [
    {
      title: "Your client stays your client.",
      body: "We do the work behind your firm. We do not contact your clients unless you arrange it, and we never approach them to work with us directly.",
    },
    {
      title: "Talk to the people doing the work.",
      body: "You can speak to our team directly, every day. You do not have to go through a ticket system or a salesperson.",
    },
    {
      title: "Never take the review.",
      body: "Your firm signs the work, so your firm reviews the work. We will never suggest a shortcut around that.",
    },
    {
      title: "Say the hard thing early.",
      body: "If we are not right for your firm, the honest place to say so is the first call, not month three.",
    },
  ],
} as const;

/* --- Where we are ------------------------------------------------ *
 * The team-size sentence is one the client writes, e.g. "There are nine of us
 * today." A small honest number is more credible than silence, and far more
 * credible than an inflated one - so when it is missing, the sentence is simply
 * absent rather than hedged.                                              */

export const whereWeAre = {
  h2: "Where we are",
  paragraphs: [
    [
      `We are in ${site.officeCity}, India, in our own office.`,
      site.teamSizeStatement,
      "We work evening hours in India so that we overlap your mornings.",
    ]
      .filter(Boolean)
      .join(" "),
    "You are welcome to see it. Ask on the call and we will walk you around the office on video, or you can visit if you are ever in India.",
  ],
} as const;

/* --- The founder ------------------------------------------------- *
 * A signature under the story, not a profile card.
 *
 * The portrait and the two-line biography were removed at the client's request:
 * both were placeholders waiting on a photograph that does not exist yet. The
 * name stays, because the story is written in the first person and an unsigned
 * "I" is weaker than no story at all.
 *
 * The name and role come from settings, so changing who the site presents as
 * founder is one edit in /admin - it flows to the signature, the Person
 * structured data, the blog author block and the autoresponder signatures at
 * once.                                                                  */
/** Both co-founders, in the order they appear on the page. */
export const leaders = [
  { name: site.founder.name, role: site.founder.role },
  { name: site.secondFounder.name, role: site.secondFounder.role },
] as const;

export const founder = {
  name: site.founder.name,
  role: site.founder.role,
} as const;

/* --- How we build our team ------------------------------------------------- *
 * This replaced a team section of photographs and job titles, at the client's
 * request.
 *
 * It is the better use of the space anyway. Spec 2.2 puts "Will the work be any
 * good?" first among the five objections, and names what she needs to see:
 * named qualifications, US-specific training, and a named reviewer in the
 * process. A grid of faces does not answer that; the hiring bar does. And About
 * is the page where a person answers it in their own voice.
 *
 * Every line here is a claim already made elsewhere on the site - the hiring
 * standard from spec 7.1.6, the checks from 7.4.4, the process from 7.3.3 - so
 * this section introduces nothing new to verify. It deliberately makes no
 * retention claim: spec 3.7 bans those until they are true and measurable, so
 * the copy describes the arrangement and lets the reader draw the conclusion.  */

export const howWeHire = {
  h2: "How we build our team",
  intro:
    "Will the work be any good? A promise does not answer that. A clear standard for our people and a review step do. Here are both.",
  before: {
    h4: "Before anyone joins us",
    items: [
      "A commerce graduate - B.Com or M.Com - who has already worked on US books. We do not train people on your clients.",
      "Good spoken and written English, checked before they join, because they work in English all day.",
      "Background verification: identity, address, education and previous employment.",
      "Reference checks with at least one previous employer.",
      "A signed confidentiality agreement before they see anything at all.",
    ],
  },
  after: {
    h4: "Once they do",
    items: [
      "They are our employee, on our payroll, at a desk in our office. Not a freelancer, and never subcontracted.",
      "They follow your written process, so the work is done the way your firm likes it.",
      "A senior team lead reviews their work before it reaches you, and then you review it.",
      "Ongoing US GAAP and software training, on our time and at our cost.",
      "When someone is on leave, we cover the work. You are not billed extra for it.",
    ],
  },
  closing:
    "And then you check it. You do the final review on everything we return, and you decide what goes to your client.",
} as const;

/* --- Being a new firm -------------------------------------------- *
 * The elephant on an About page for a firm with no client list, answered
 * instead of avoided.
 *
 * This is the same move the Security page makes in spec 7.4.9 with "What we do
 * not claim", which the specification calls counter-intuitive and highly
 * effective because every competitor does the opposite. The research behind the
 * spec found the whole category claiming trust with badges and large counters, so
 * saying the quiet part out loud is the one thing a new firm can do that a firm
 * of a thousand people cannot copy.
 *
 * No numbers are claimed here - no team size, no client count, no capacity
 * limit - because none of those are confirmed and spec 3.7 bans them until they
 * are. The honesty does the work instead.
 *
 * 23 Dec 2026: at the client's request the copy no longer says the firm is
 * new. It leads with the team's experience (7+ years each, client-stated) and
 * still claims no clients, logos or case studies.                           */

export const newFirm = {
  h2: "A senior team. Here is what you get, and what you do not.",
  intro:
    "Everyone who works on your clients’ books has more than seven years in US accounting and bookkeeping. We take on a small number of firms at a time, so that experience goes into your work instead of being spread thin.",
  buys: {
    h4: "What you get",
    items: [
      "You will not be client four hundred. When something goes wrong you will be talking to the people who can fix it.",
      "We have no template to protect, so the process gets built around how your firm already works rather than the other way round.",
      "We publish our setup timeline and our service commitments in writing. You can hold us to them.",
    ],
  },
  costs: {
    h4: "What you do not get",
    items: [
      "No case studies to read. What we offer instead is ten hours of real work on your real books, free, which tells you more than a case study would.",
      "No SOC 2 report. We say exactly what we do and do not hold on our security page rather than implying otherwise.",
      "If you need a large team at short notice, we are not the right firm. We will tell you that on the call, not in month three.",
    ],
  },
  closing:
    "If you need a careful, experienced team doing your clients’ books properly from the first month, we can do that now. The quickest way to check is the free pilot.",
  links: {
    security: { label: "what we do and do not claim", href: routes.security },
    pilot: { label: "the free 10-hour pilot", href: routes.freePilot },
  },
} as const;

export const closing = {
  linkLabel: "Book a 20-minute call",
  linkHref: routes.bookACall,
} as const;
