/**
 * Home — "The valley is coming online." A corporate overview of an AI
 * infrastructure and platform company (owner, Dec 2026): what CoreValley
 * is, the three layers it sells, why here and not abroad, the figures it
 * stands behind, how workload data is protected, what the platform is for,
 * and how an organisation starts. No AI primer and no application demo.
 *
 * Below the hero every section is one instrument reading the same valley
 * (components/home/*): each has one thing to touch, and each is complete
 * and readable before anything moves. GPUs are named generally here; the
 * figures live on /hardware (CTO ruling, 14 Oct 2026). Product names come
 * from the catalogue (copy/en/products.ts), every number from lib/facts.ts,
 * and a disclaimer sits next to its claim (docs/revamp/04 §2a).
 */
import type { AnyProductSlug } from "@/copy/en/products";
import { fact, v } from "@/lib/facts";
import { INFRASTRUCTURE } from "./infrastructure";

export type TrustId = "residency" | "isolation" | "access" | "training" | "incident" | "account";

export interface Camp {
  id: "explore" | "build" | "production";
  title: string;
  line: string;
  need: string;
  next: string;
  products: AnyProductSlug[];
}

export const HOME = {
  meta: {
    title: "CoreValley — Nepal's own AI cloud, in the Kathmandu Valley",
    description:
      "Run AI for your organisation without sending data abroad. A hydro-powered AI cloud in the Kathmandu Valley, billed in rupees, with support from the engineers who run it.",
  },

  hero: {
    /** "The valley is / coming online." — "online." is the lit word. */
    title: { line1: "The valley is", line2: "coming", lit: "online." },
    lead: "Nepal's own AI cloud. Put AI to work for your organisation, with your data kept in Nepal and your bill in rupees.",
    primary: { href: "/contact", label: "Request access" },
    secondary: { href: "#what", label: "See what we offer" },
    facts: [
      { value: "In Nepal", label: "your data stays here" },
      { value: "In rupees", label: "pay only for what you use" },
      { value: "Safe with us", label: "your data, protected" },
    ],
  },

  builtOn: {
    label: "Built on",
  },

  /** The catalogue as three elevations of one valley, highest first. */
  what: {
    kicker: "What we do",
    title: "One platform.",
    continuation: "Three elevations.",
    lead: "CoreValley is an AI cloud in the Kathmandu Valley. GPU infrastructure at the base, a managed platform above it, and models in production on top. Start at the level that fits your work.",
    figure: "Fig. 01 — Kathmandu Valley, elevation. One dot is about 370 m of ground.",
    layers: [
      {
        id: "run",
        band: "Ridgeline",
        who: "I want to use AI in my organisation",
        line: "Models behind an API your products can call, processed in Nepal.",
      },
      {
        id: "build",
        band: "Slopes",
        who: "I want to build and deploy AI",
        line: "A private workspace with the tools ML teams already use, run and upgraded by us.",
      },
      {
        id: "scale",
        band: "Valley floor",
        who: "I need infrastructure for serious workloads",
        line: "NVIDIA GPUs, whole or in isolated slices, with the networking and storage they need.",
      },
    ] satisfies { id: "run" | "build" | "scale"; band: string; who: string; line: string }[] as {
      id: "run" | "build" | "scale";
      band: string;
      who: string;
      line: string;
    }[],
    links: [
      { href: "/products", label: "All products" },
      { href: "/platform", label: "How the platform works" },
    ],
  },

  /**
   * Here and abroad, on one switch. No prices and no named competitor; the
   * latency figure carries its disclaimer (docs/revamp/04 §2a).
   */
  why: {
    kicker: "Why CoreValley",
    title: "Why here,",
    continuation: "and not a cloud abroad.",
    lead: "Flip the switch and read down. Six things change when your AI runs in Nepal.",
    switch: { label: "Where your AI runs", abroad: "Abroad", here: "Here" },
    rows: [
      {
        topic: "Workload data",
        abroad: "Processed outside Nepal",
        here: "Stored and processed in the Kathmandu Valley",
      },
      { topic: "Invoice", abroad: "US dollars", here: "Nepalese rupees" },
      { topic: "How you pay", abroad: "International card or wire", here: v("billing.rails") },
      { topic: "Exchange rate", abroad: "Your cost moves with the dollar", here: "None. You are billed in rupees" },
      { topic: "Support", abroad: "From abroad", here: "Engineers in Kathmandu, on Nepal time" },
      {
        topic: "Network distance",
        abroad: "An international round trip",
        here: `${v("place.latency")} round trip inside the valley`,
        note: fact("place.latency").footnote,
      },
    ] satisfies { topic: string; abroad: string; here: string; note?: string }[] as {
      topic: string;
      abroad: string;
      here: string;
      note?: string;
    }[],
    constantsTitle: "And what you get either way",
    constants: [
      { title: "NVIDIA GPUs", body: "Whole GPUs or isolated slices of one, on demand or reserved for a term." },
      { title: "A managed platform", body: "Notebooks, pipelines, training and serving, run and upgraded by us." },
      {
        title: "Engineers through deployment",
        body: "The people who run the platform can plan, build and run the work with you.",
      },
    ],
    link: { href: "/company", label: "About the company" },
  },

  /** Four instruments, each one fact with its limit said beside it. */
  figures: {
    kicker: "Infrastructure",
    title: "The valley, in figures.",
    continuation: "Each with its limit.",
    lead: "We publish what we can stand behind, and say what each number does and does not cover.",
    uptime: {
      label: "Facility availability",
      body: "The commitment covers the datacentre facility: power, cooling and the building. Service levels for CoreValley services are set out in your agreement.",
      lens: "Show it as time",
      lensOpen: "One day of the year, hour by hour. Everything the commitment allows fits inside one of them.",
      link: { href: "/infrastructure#power", label: "The datacentre" },
    },
    meter: {
      label: "Billing",
      body: `GPU time is billed ${v("billing.unit").toLowerCase()}, with a ${v("billing.minimum")} minimum per run. Start a job and stop it to see what would be billed.`,
      start: "Start a job",
      stop: "Stop the job",
      idle: "Meter stopped",
      running: "Meter running",
      billed: "Billed",
      minimum: "the minimum",
      link: { href: "/pricing", label: "How billing works" },
    },
    hydro: {
      label: "Power",
      body: "Our datacentre runs on Nepal's grid. The figure is hydropower's share of the country's installed capacity, not a certificate.",
    },
    latency: {
      label: "Network",
      bar: "Round trip inside the valley, against a blink",
    },
    money: `Billed in ${v("billing.currency")}. Rates are ${v("billing.rates").toLowerCase()}; every request gets a firm quote in rupees ${v("contact.reply").toLowerCase()}.`,
  },

  /** Each commitment matches /trust (copy/en/trust.ts). No certificate is named. */
  trust: {
    kicker: "Security and data",
    title: "Your workload data",
    continuation: "does not leave Nepal.",
    lead: "For banks, insurers, hospitals and public bodies that need to know where their data is and who can reach it. Try to drag it out.",
    figure: "Fig. 02 — Kathmandu Valley, contours every 100 m. Markers are illustrative, not locations.",
    inside: "Inside Nepal",
    outside: "Outside Nepal",
    workload: {
      title: "Workload data",
      items: ["Datasets", "Models", "Prompts", "Outputs", "Logs"],
      held: "Stays in Nepal",
      hint: "Drag a marker past the line",
    },
    account: {
      title: "Account services",
      items: ["Sign-in", "Email", "Contact form"],
    },
    items: [
      {
        id: "residency",
        title: "Workload data stays in Nepal",
        body: "Datasets, models, prompts and outputs are stored and processed in the Kathmandu Valley, and not replicated outside Nepal.",
      },
      {
        id: "isolation",
        title: "Isolated in hardware",
        body: "Your GPU, or your MIG slice, runs only your work. Slices are separated inside the GPU itself.",
      },
      {
        id: "access",
        title: "Seen only when you ask",
        body: "Our staff open your workloads only for support you ask for, or when the law requires it.",
      },
      {
        id: "training",
        title: "Never used for training",
        body: "We don't sell your data, and we don't train anything on your workloads or prompts.",
      },
      {
        id: "incident",
        title: "Told within 72 hours",
        body: "If an incident affects your data, we tell you within 72 hours of confirming it: what happened and what we are doing.",
      },
      {
        id: "account",
        title: "What does leave, said plainly",
        body: "Signing in and email go through providers outside Nepal, and so does this website's contact form. None of them see your workload data.",
      },
    ] satisfies { id: TrustId; title: string; body: string }[] as { id: TrustId; title: string; body: string }[],
    links: [
      { href: "/trust", label: "Trust and data handling" },
      { href: "/legal/data-residency", label: "Data residency" },
    ],
  },

  cases: {
    kicker: "Use cases",
    title: "What the valley is for.",
    continuation: "Work worth running close to home.",
    lead: "Examples of what organisations in Nepal could build on the platform. They are illustrations, not customer deployments.",
    labels: { problem: "The problem", does: "What the system does", why: "Why close to home", runs: "Runs on" },
    hint: "Drag, scroll or use the arrow keys",
    links: [
      { href: "/use-cases", label: "All use cases" },
      { href: "/solutions", label: "Solutions by industry" },
    ],
  },

  /** Three stages on one platform; the five entry products map into them. */
  grow: {
    kicker: "Start small",
    title: "Start small.",
    continuation: "Climb when the work does.",
    lead: "Three stages on one platform. Begin where your work is today and move up when it grows.",
    figure: "Fig. 03 — A real cross-section: the valley floor north of Kathmandu, up to the rim.",
    labels: { use: "You use", need: "You need", next: "Move up when" },
    camps: [
      {
        id: "explore",
        title: "Explore",
        line: "Hosted models and APIs.",
        need: "An API key. No GPUs to size, start or stop.",
        next: "You want your own data or your own model in the loop.",
        products: ["serverless-apis"],
      },
      {
        id: "build",
        title: "Build",
        line: "A GPU slice or a managed workspace.",
        need: "Your data and a notebook. Billed by the second.",
        next: "One slice is no longer enough, or the work has become steady.",
        products: ["mig-slicing", "platform", "fine-tuning"],
      },
      {
        id: "production",
        title: "Production",
        line: "Whole GPUs, reserved capacity, live endpoints.",
        need: "A workload that runs every day, and a term if you want capacity held.",
        next: "You are there. Our engineers stay with you.",
        products: ["on-demand", "reserved", "inferencing"],
      },
    ] satisfies Camp[] as Camp[],
    rope: "Same account · same data · same workspace",
    services: { label: "Engineers alongside you at every stage", product: "services" as AnyProductSlug },
  },

  /** What happens after the button, and a brief the visitor can compose. */
  start: {
    kicker: "How to start",
    title: "Tell us the work.",
    continuation: "We come back with a plan.",
    lead: "CoreValley is in early access. Our team brings each organisation on board, so the first step is a short brief.",
    composer: {
      label: "Your brief",
      parts: ["We want to", "for", "and we are"],
      goal: [
        "use ready-made models",
        "fine-tune a model",
        "train our own model",
        "serve our own model",
        "rent GPU capacity",
        "find where to begin",
      ],
      who: [
        "a bank",
        "a finance company",
        "an insurer",
        "a university or lab",
        "a startup",
        "a public body",
        "another organisation",
      ],
      when: ["ready to start", "planning this quarter", "exploring for now"],
    },
    steps: [
      {
        title: "Your brief",
        body: "What you want to run, the data or model you have, and when you need it. Plain words are enough.",
        time: "About a minute",
      },
      {
        title: "Plan and firm quote",
        body: "We check the work against capacity and send a capacity plan with a firm price in rupees.",
        time: v("contact.reply"),
      },
      {
        title: "Onboarding",
        body: "We set up your organisation's private workspace and help you bring your first workload.",
        time: "With our engineers",
      },
    ],
    ticket: "Request",
    action: { href: "/contact?intent=workloads", label: "Send this brief" },
    after: "You decide after you see the quote.",
    mail: "Or write to us",
  },

  /** Answers reuse the owning page's wording where one exists. */
  faq: {
    kicker: "Questions",
    title: "About CoreValley.",
    items: [
      {
        q: "What does CoreValley provide?",
        a: "GPU compute on NVIDIA hardware, a managed AI platform, model serving and APIs, storage, networking and engineering services, all run from a datacentre in the Kathmandu Valley.",
      },
      {
        q: "Can we start now?",
        a: `CoreValley is in early access. Tell us what you want to run; we check it against capacity and reply ${v("contact.reply").toLowerCase()} with a plan and a firm quote in rupees.`,
      },
      { q: "Where is our data kept?", a: INFRASTRUCTURE.faq[0].a },
      {
        q: "What does it cost?",
        a: `GPU time is billed ${v("billing.unit").toLowerCase()}, in Nepalese rupees, with a ${v("billing.minimum")} minimum. Rates are ${v("billing.rates").toLowerCase()}; until then, every request gets a firm quote in rupees ${v("contact.reply").toLowerCase()}.`,
      },
      {
        q: "Do we need our own AI engineers?",
        a: "No. Our engineers can plan, build and run the work with you. Engineering work is scoped and quoted before it starts.",
      },
      {
        q: "How reliable is the datacentre?",
        a: fact("place.uptime").footnote!,
      },
    ],
    /** Every number on the page carries its date (docs/revamp/04 §1). */
    asOf: "Figures on this page are as of",
  },

  close: {
    kicker: "Request access",
    title: "Bring the work.",
    continuation: "We run what is underneath.",
    lead: `Tell us what you want to run. We reply ${v("contact.reply").toLowerCase()}, from Kathmandu.`,
    primary: { href: "/contact?intent=workloads", label: "Request access" },
    secondary: { href: "/trust", label: "How we protect data" },
    routes: [
      { href: "/contact?intent=partner", label: "Partner with us" },
      { href: "/contact?intent=press", label: "Press" },
      { href: "/jobs", label: "Careers" },
      { href: "/contact?intent=support", label: "Support" },
    ],
  },

  /** The rail beside the page: one mark per section, by its id. */
  rail: [
    { id: "what", label: "Platform" },
    { id: "why", label: "Why here" },
    { id: "figures", label: "Figures" },
    { id: "trust", label: "Data" },
    { id: "cases", label: "Use cases" },
    { id: "grow", label: "Start small" },
    { id: "start", label: "How to start" },
  ],
} as const;
