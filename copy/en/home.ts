/**
 * Home — "The valley is coming online." A corporate overview of an AI
 * infrastructure and platform company (owner, Dec 2026): what CoreValley
 * is, the three layers it sells, why CoreValley, the figures it
 * stands behind, how workload data is protected, what the platform is for,
 * and how an organisation starts. No AI primer and no application demo.
 *
 * Below the hero the sections share one vocabulary (components/home/*):
 * plain figures and ruled lists, and one map of the real valley (Security
 * and data). Each is complete and readable before anything
 * moves. The site is dark only. GPUs are named with their headline memory
 * only (the five layers, and one figure: what fits on one GPU; owner, Dec
 * 2026); the rest of the figures live on /hardware, and there are no counts
 * (CTO ruling, 14 Oct 2026). Product names come
 * from the catalogue (copy/en/products.ts), every number from lib/facts.ts,
 * and a disclaimer sits next to its claim (docs/revamp/04 §2a).
 */
import type { AnyProductSlug } from "@/copy/en/products";
import { fact, v } from "@/lib/facts";
import { INFRASTRUCTURE } from "./infrastructure";
import { STACK } from "./stack";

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

  /**
   * The catalogue as three layers, in the Products menu's order. `figure`
   * and each layer's `band` belong to the valley drawing
   * (components/home/strata.tsx), which is kept but not on the page.
   */
  what: {
    kicker: "What we do",
    title: STACK.title,
    continuation: STACK.continuation,
    lead: "CoreValley runs every layer an AI application stands on, in the Kathmandu Valley: the power, the NVIDIA GPUs, the datacentre and the platform. You bring the models and the application.",
    credit: "The five layers are NVIDIA's framing, from Jensen Huang.",
    /* `figure` and `layers` belong to the valley drawing kept in
       components/home/strata.tsx; nothing on the page reads them. */
    figure: "Kathmandu Valley, elevation. One dot is about 370 m of ground.",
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
   * Why CoreValley, for a customer anywhere (owner, Dec 2026: the earlier
   * "here, not abroad" comparison read as Nepal-only). Six reasons that hold
   * wherever the organisation is, then what is particular to Nepal. No
   * prices, no named competitor and no comparison with another cloud; the
   * latency figure carries its disclaimer (docs/revamp/04 §2a).
   */
  why: {
    kicker: "Why CoreValley",
    title: "Six reasons,",
    continuation: "wherever you work.",
    lead: "What you get on CoreValley, whether your organisation is in Kathmandu or on another continent.",
    rows: [
      {
        topic: "Data",
        title: "One known location",
        body: "Workload data is stored and processed in our datacentre in the Kathmandu Valley, and is not replicated outside Nepal.",
      },
      {
        topic: "Compute",
        title: "NVIDIA GPUs, whole or sliced",
        body: "A whole GPU, or a hardware-isolated slice of one, on demand or reserved for a term.",
      },
      {
        topic: "Platform",
        title: "Managed for you",
        body: "Notebooks, pipelines, training and serving, run and upgraded by us.",
      },
      {
        topic: "People",
        title: "Engineers through deployment",
        body: "The people who run the platform can plan, build and run the work with you.",
      },
      {
        topic: "Terms",
        title: "A firm quote first",
        body: `${v("contact.reply")}, you get a capacity plan and a firm price. You decide after you see it.`,
      },
      {
        topic: "Power",
        title: "A hydropower grid",
        body: `${fact("place.power").footnote} Hydropower is ${v("place.gridHydro")} of the country's installed capacity. That is a share of capacity, not a certificate.`,
      },
    ] satisfies { topic: string; title: string; body: string }[] as { topic: string; title: string; body: string }[],
    localTitle: "And if you are in Nepal",
    local: [
      {
        title: "Billed in rupees",
        body: `Invoices in Nepalese rupees, paid by ${v("billing.rails").toLowerCase()}. No exchange rate to plan around.`,
      },
      { title: "Support on Nepal time", body: "Engineers in Kathmandu, working the hours you do." },
      {
        title: `${v("place.latency")} inside the valley`,
        body: fact("place.latency").footnote!,
      },
    ],
    abroad: { href: "/contact", label: "Outside Nepal? Tell us what you want to run" },
    link: { href: "/company", label: "About the company" },
  },

  /** Four facts, each with its limit said beside it. Plain figures, nothing to operate. */
  figures: {
    kicker: "Infrastructure",
    title: "The valley, in figures.",
    continuation: "Each with its limit.",
    lead: "We publish what we can stand behind, and say what each number does and does not cover.",
    uptime: {
      label: "Facility availability",
      allow: "of downtime allowed in a year.",
      body: "Covers the datacentre facility: power, cooling and the building. Service levels for CoreValley services are set out in your agreement.",
      link: { href: "/infrastructure#power", label: "The datacentre" },
    },
    billing: {
      label: "Billing",
      body: `GPU time is billed ${v("billing.unit").toLowerCase()}, with a ${v("billing.minimum").replace(" seconds", "-second")} minimum per run.`,
      link: { href: "/pricing", label: "How billing works" },
    },
    fits: {
      label: "On one GPU",
      body: `A language model with 70 billion parameters fits on a single GPU at 8-bit precision, with room left for the conversations it is holding. Each card has ${v("gpu.memory")} of memory (NVIDIA's figure). What fits depends on the model and how it is stored.`,
      strip: "The model's weights: about half of one card",
    },
    latency: {
      label: "Network",
      bar: "Round trip inside the valley, against a blink",
    },
    money: `Billed in ${v("billing.currency")}. Rates are ${v("billing.rates").toLowerCase()}; every request gets a firm quote in rupees ${v("contact.reply").toLowerCase()}.`,
  },

  /**
   * Each commitment matches /trust (copy/en/trust.ts). No certificate is
   * named. Worded for a customer anywhere (owner, Dec 2026): where the data
   * is and who can reach it, not "for Nepal's institutions".
   */
  trust: {
    kicker: "Security and data",
    title: "You know where your data is,",
    continuation: "and who can reach it.",
    lead: "For any organisation that has to answer both questions, in Nepal or abroad. Your workload data stays in one place, the Kathmandu Valley. Try to drag it out.",
    figure: "Fig. 01 — Kathmandu Valley, contours every 100 m. Markers are illustrative, not locations.",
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
    continuation: "Work that needs real GPUs.",
    lead: "Examples of what a team could build on the platform. Open one for the detail. They are illustrations, not customer deployments.",
    runs: "Runs on",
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
    labels: { use: "You use", need: "You need", next: "Move up when", last: "From here" },
    camps: [
      {
        id: "explore",
        title: "Explore",
        line: "A model behind a managed endpoint.",
        need: "An API key. We run the GPUs behind it.",
        next: "You want your own data or your own model in the loop.",
        products: ["inferencing"],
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
    same: "Same account · same data · same workspace",
    services: { label: "Engineers alongside you at every stage", product: "services" as AnyProductSlug },
  },

  /** The action, and what happens after the button. Says plainly that this is early access. */
  start: {
    kicker: "How to start",
    title: "Bring the work.",
    continuation: "We run what is underneath.",
    lead: "CoreValley is in early access. Our team brings each organisation on board, so the first step is a short brief.",
    primary: { href: "/contact?intent=workloads", label: "Request access" },
    reply: `We reply ${v("contact.reply").toLowerCase()}, from Kathmandu. You decide after you see the quote.`,
    secondary: { href: "/trust", label: "How we protect data" },
    stepsLabel: "What happens next",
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
  },

  /** Answers reuse the owning page's wording where one exists. */
  faq: {
    kicker: "Questions",
    title: "About CoreValley.",
    items: [
      {
        q: "What does CoreValley provide?",
        a: "GPU compute on NVIDIA hardware, a managed AI platform, model serving, storage and forward-deployed engineers, all run from a datacentre in the Kathmandu Valley.",
      },
      {
        q: "Can we start now?",
        a: `CoreValley is in early access. Tell us what you want to run; we check it against capacity and reply ${v("contact.reply").toLowerCase()} with a plan and a firm quote in rupees.`,
      },
      { q: "Where is our data kept?", a: INFRASTRUCTURE.faq[0].a },
      {
        q: "What does it cost?",
        a: `GPU time is billed ${v("billing.unit").toLowerCase()}, in Nepalese rupees, with a ${v("billing.minimum").replace(" seconds", "-second")} minimum. Rates are ${v("billing.rates").toLowerCase()}; until then, every request gets a firm quote in rupees ${v("contact.reply").toLowerCase()}.`,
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
    ask: { href: "/contact", label: "Something else? Write to us" },
    /** Every number on the page carries its date (docs/revamp/04 §1). */
    asOf: "Figures on this page are as of",
  },

  /** The last block: one door per reason someone is here. */
  climb: {
    kicker: "Start the climb",
    title: "What are you here for?",
    lead: "Pick one. It takes about a minute.",
  },

  /** The rail beside the page: one mark per section, by its id. */
  rail: [
    { id: "what", label: "Platform" },
    { id: "why", label: "Why CoreValley" },
    { id: "figures", label: "Figures" },
    { id: "trust", label: "Data" },
    { id: "cases", label: "Use cases" },
    { id: "grow", label: "Start small" },
    { id: "start", label: "How to start" },
    { id: "faq", label: "Questions" },
    { id: "climb", label: "Get in touch" },
  ],
} as const;
