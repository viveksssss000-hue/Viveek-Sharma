/**
 * For CPA Firms - the MAIN sales page. URL: /bookkeeping-services-for-cpa-firms
 *
 * The deep, keyword-targeted page and the longest on the site - 1,400 to 1,800
 * words of real content. The URL is deliberately long because it matches the
 * main target keyword phrase; it must never be shortened to /services.
 *
 * The pricing section carries id="pricing", because the footer link, the mobile
 * menu and the 404 page all point at it. There is no separate pricing page.
 */



export const header = {
  eyebrow: "For CPA and accounting firms",
  h1: "The accounting team behind your CPA firm.",
  intro:
    "Send us your clients’ monthly books, overflow work or cleanups. We do the work and you stay in charge.",
} as const;

/* --- Section 2: The three ways firms use us (7.2.3) ---------------- */

export const threeWays = {
  h2: "Three ways to work with us.",
  cards: [
    {
      h4: "Monthly client bookkeeping",
      body: "You assign the clients. Our team does their books every month, all year, in your software and on your process. Each month the work comes back to you for final review.",
    },
    {
      h4: "Busy season overflow",
      body: "For firms with too much work from January to April, or at a client’s year-end. Send us more in the busy months and less after. Please tell us three weeks before you need the extra help.",
    },
    {
      h4: "Cleanup and catch-up projects",
      body: "A client who has not reconciled since March, or messy books you took over. We quote these as a project with a fixed hour estimate. You approve the estimate before we start.",
    },
  ],
} as const;

/* --- Section 3: The work, task by task (7.2.4) --------------------- *
 * Real unordered lists, so the content is machine-readable and works with a
 * screen reader. This is the section that earns the search rankings.     */

export const taskGroups = {
  h2: "Work you can send us.",
  groups: [
    {
      h3: "Daily and weekly work",
      items: [
        "Categorising and coding transactions to your chart of accounts",
        "Bank and credit card reconciliations",
        "Entering and coding bills in Bill.com, QuickBooks or Xero",
        "Preparing payment runs for your approval",
        "Raising client invoices and sending statements",
        "Chasing overdue receivables using your scripts and your tone",
        "Filing source documents in Dext, Hubdoc or your document portal",
        "Flagging anything unusual to you the same day, in writing",
      ],
    },
    {
      h3: "Month-end close",
      items: [
        "Working your close checklist, in your order",
        "Prepaid expense schedules and amortisation",
        "Accrual entries for known unbilled costs",
        "Fixed asset register updates and depreciation entries",
        "Payroll journals reconciled to the ADP, Gusto or Paychex report",
        "Intercompany and loan account reconciliations",
        "Balance sheet account reconciliations with supporting schedules",
        "Draft financial statements prepared for your review",
        "A written close summary listing what was done, what was assumed and what needs your decision",
      ],
    },
    {
      h3: "Payables and receivables",
      items: [
        "Vendor record setup and maintenance, including W-9 collection tracking",
        "Three-way matching where the client uses purchase orders",
        "Aged payables and aged receivables reporting",
        "Credit memo and refund processing",
        "1099-NEC and 1099-MISC preparation and vendor data cleanup",
      ],
    },
    {
      h3: "Sales tax and compliance support",
      items: [
        "Sales tax reconciliation between the ledger and the filing platform",
        "Preparing multi-state sales tax filings for your review and submission",
        "Reconciling sales tax collected to sales tax payable",
        "Maintaining exemption certificate records",
      ],
    },
    {
      h3: "Cleanup and catch-up",
      items: [
        "Rebuilding unreconciled bank and credit card accounts, month by month",
        "Correcting misclassified transactions and undoing duplicate entries",
        "Resolving negative balances and suspense accounts",
        "Reconstructing missing periods from statements and source documents",
        "Migrating from spreadsheets, or between QuickBooks Desktop and QuickBooks Online, or into Xero",
        "Producing a written summary of every correction made, so your review is fast",
      ],
    },
  ],
} as const;

/* --- Section 4: Software (7.2.5) ---------------------------------- *
 * [CONFIRM] Delete any package the team has not actually worked in. A list of
 * packages nobody has used is the easiest claim on the site for a buyer to
 * catch. Plain text names, never third-party logos (trademark rules, and a
 * wall of borrowed logos implies partnerships that do not exist).        */

export const software = {
  h2: "The software our team works in.",
  groups: [
    {
      label: "Ledgers",
      items: [
        "QuickBooks Online",
        "QuickBooks Desktop",
        "Xero",
        "Sage Intacct",
        "NetSuite",
        "Wave",
        "Zoho Books",
      ],
    },
    {
      label: "Payables and expenses",
      items: ["Bill.com", "Ramp", "Expensify", "Melio", "Dext", "Hubdoc"],
    },
    {
      label: "Payroll",
      items: ["Gusto", "ADP", "Paychex", "QuickBooks Payroll", "Rippling"],
    },
    {
      label: "Practice and workflow",
      items: [
        "Karbon",
        "Canopy",
        "Jetpack Workflow",
        "Asana",
        "ClickUp",
        "Slack",
        "Microsoft Teams",
      ],
    },
    { label: "Sales tax", items: ["Avalara", "TaxJar"] },
  ],
  closing:
    "Using something not on this list? We will train our team on it during setup at no charge.",
} as const;

/* --- Section 6: What we do not do (7.2.7, replaced by CO-02) ------ *
 * The line is drawn at JUDGEMENT rather than at service type, so every item
 * stays true permanently. The previous list excluded "audit or assurance
 * support, including workpapers and testing" - a service the firm intends to
 * offer in a later phase, and a published exclusion that is later retracted
 * does more damage to a professional buyer's trust than never having published
 * it at all.
 *
 * Note what the new items deliberately do NOT say: they do not offer standards
 * research, benchmarking or documentation support as a service. This list states
 * a boundary. It does not sell anything.
 *
 * Blog article 22, "What we will not do, and why", MUST match this list word for
 * word. If the two ever differ, this page wins.                          */

export const boundaries = {
  h2: "What we do not do.",
  intro:
    "We would rather lose an enquiry than take work we are not the right firm for.",
  items: [
    "Tax return preparation or review. We do not prepare 1040s, 1120s, 1065s or any other return.",
    "Signing off on anything. Review and sign-off is your firm’s work and cannot be outsourced.",
    "Reaching accounting conclusions. We do not write technical memos or position papers that decide a treatment. That judgement is your firm’s and it stays there.",
    "Making audit judgements. We do not determine materiality, conclude on going concern, or decide whether audit evidence is sufficient.",
    "Talking to your clients, unless you specifically ask us to and set it up with them first.",
    "Holding your clients’ data on our own systems. It stays in yours.",
    "Going around your firm to your clients. A client you bring through your firm stays yours - we will never approach them to work with us directly.",
  ],
  closing:
    "That last point matters. We also help some businesses that come to us directly. But a client you send us through your firm is your client, and it stays that way.",
} as const;

/* --- Section 7: Fit (7.2.8) -------------------------------------- *
 * Qualifies leads before they book, which saves the client sales time.  */

export const fit = {
  h2: "Is this a good fit for your firm?",
  good: {
    h4: "It works well when",
    items: [
      "You have client bookkeeping you would happily send out, every month or every busy season",
      "Your clients are mostly on cloud accounting software",
      "You have a way you like things done. If it is not written down yet, we will write it down with you",
      "You can spend about two hours in the first two weeks helping us set up",
      "You want one partner who learns how your firm works, and you want to keep the final review",
    ],
  },
  bad: {
    h4: "It does not work well when",
    items: [
      "You only have a few hours of work now and then, with nothing regular to send",
      "All the work is on desktop software with no remote access and no plan to change",
      "You want us to make judgement calls without your review, which no outsourced provider should ever do",
      "You need tax return preparation, which we do not offer",
      "You want the cheapest hourly rate you can find. We are not competing on that",
    ],
  },
  closing:
    "If the second list sounds like your firm, tell us on the call. We will be honest about it. We will also tell you if we think you should wait.",
} as const;

/* --- Section 8: FAQ for this page (7.2.9) ------------------------- */

export const faqHeading = "Questions about the work itself.";

export const faqs = [
  {
    q: "How many clients can we send you?",
    a: "It depends on the volume and how clean the books are. A client with 40 transactions a month and one bank account is very different from a restaurant with three locations and daily deposits. We look at your actual client list, estimate the hours and start with a few clients. We are a new firm, so if it is more than we can do well, we will tell you.",
  },
  {
    q: "Who sets up the process document?",
    a: "We do, with you, during setup. It is usually four to six pages. It covers your chart of accounts, your close checklist, your naming rules, how you want questions asked, and what we must never do without asking you. You review it and approve it. Everyone on our team who works on your clients follows it.",
  },
  {
    q: "What happens when someone on your team is on leave?",
    a: "The work continues. For planned leave, a trained backup from our team covers it using your process document. For unplanned absence, the team lead covers it. You are not billed extra for cover.",
  },
  {
    q: "Can we start with a cleanup project before sending monthly work?",
    a: "Yes. We quote the cleanup as a fixed hour estimate and you approve it. If it goes well, you can then send us monthly work. You can also use the free 10-hour pilot on a cleanup.",
  },
] as const;
