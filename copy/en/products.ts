/**
 * The six things we sell — the only home of product copy (docs/revamp/03 §3).
 * /products, the product pages, the header's mega panel, the home page's
 * product chapter and the contact form's choices all read from here.
 *
 * Accuracy (docs/revamp/04 §2): customers work in one AI workspace on
 * NVIDIA H200 NVL GPUs. CTO ruling, 14 Oct 2026: no detailed specifications
 * — no GPU or server counts, server, network or storage details, platform
 * product names or software licensing. Numbers come from lib/facts.ts by id.
 */
import type { FactId } from "@/lib/facts";
import { v } from "@/lib/facts";
import type { GlyphName } from "@/components/system/dot-glyph";

export type ProductSlug = "reserved" | "on-demand" | "inferencing" | "mig-slicing" | "storage" | "services";

/** Catalogue offerings with a page of their own beyond the six core products. */
export type MoreProductSlug =
  | "fine-tuning"
  | "platform"
  | "orchestration"
  | "applications"
  | "modelops";

export type AnyProductSlug = ProductSlug | MoreProductSlug;

export interface Product<S extends AnyProductSlug = ProductSlug> {
  slug: S;
  name: string;
  /** One line for menus and cards. */
  promise: string;
  /** The hero headline (≤ 6 words). */
  tagline: string;
  /** The hero lead (≤ 30 words). */
  summary: string;
  glyph: GlyphName;
  bestFor: string;
  billing: string;
  commitment: string;
  steps: { title: string; body: string }[];
  features: { title: string; body: string }[];
  /** At most three key specs; the full sheet lives on /hardware. */
  specs: FactId[];
  faq: { q: string; a: string }[];
  meta: { title: string; description: string };
  /** Who it's for, in plain words: one card per kind of team. */
  audience?: { title: string; body: string }[];
  /** Real jobs it does, one line each. */
  examples?: string[];
}

export const PRODUCTS: Product[] = [
  {
    slug: "reserved",
    name: "Reserved GPUs",
    promise: "H200 NVL capacity held for you, for a term.",
    tagline: "Capacity that's yours alone.",
    summary:
      "Reserve NVIDIA H200 NVL GPUs for a term you choose. They are held for your organisation the whole time, and nobody else's work runs on them.",
    glyph: "reserved",
    bestFor: "Steady training, regulated data, production",
    audience: [
      { title: "Banks and insurers", body: "Capacity that only your organisation uses, for work that answers to a regulator." },
      { title: "Teams with steady work", body: "Training and serving that run every day cost less on a term than by the second." },
      { title: "Public sector", body: "Dedicated, in-country GPUs with a fixed rupee budget for the year." },
    ],
    examples: [
      "A bank's fraud and credit models, trained and served all year",
      "A production assistant that must always have capacity",
      "A research programme with a fixed budget and timeline",
    ],
    billing: "A fixed rate for the term, in NPR",
    commitment: "A term you choose",
    steps: [
      { title: "Tell us the work", body: "The models, the data and the deadline. A few sentences is enough." },
      {
        title: "Get a capacity plan",
        body: "GPUs, storage and term, with a firm quote in rupees within one working day.",
      },
      {
        title: "Run on capacity held for you",
        body: "Your GPUs are reserved for you from the first day of the term to the last.",
      },
    ],
    features: [
      {
        title: "Held for the whole term",
        body: "No queue and no contention: the GPUs are yours from the first day of the term to the last.",
      },
      {
        title: "From one GPU to a whole server",
        body: "Reserve a single H200 NVL, or several of them.",
      },
      {
        title: "Nobody else on your GPUs",
        body: "Reserved GPUs run only your organisation's work, which keeps tenancy questions simple.",
      },
      {
        title: "The same workspace",
        body: "Notebooks, pipelines, training and serving in your workspace, on GPUs that are always there.",
      },
      {
        title: "Data that stays in Nepal",
        body: "Datasets, checkpoints and models stay in our datacentre in the Kathmandu Valley.",
      },
      {
        title: "Rates set by the term",
        body: "Your quote shows the rate for the term up front, in rupees, with nothing added later.",
      },
    ],
    specs: ["gpu.model", "gpu.memory", "gpu.bandwidth"],
    faq: [
      {
        q: "How long is a term?",
        a: "You choose. Tell us how long you need the capacity and we quote the term in rupees.",
      },
      {
        q: "Does anyone else use our GPUs?",
        a: "No. Reserved GPUs run only your organisation's work for the whole term.",
      },
      {
        q: "What do we work in?",
        a: "The same AI workspace as every CoreValley product: JupyterLab, Kubeflow, Ray, MLflow, KServe and more, ready on day one.",
      },
    ],
    meta: {
      title: "Reserved GPUs — NVIDIA H200 NVL held for your organisation",
      description:
        "Reserve NVIDIA H200 NVL GPUs in the Kathmandu Valley for a term you choose. Held for you alone, quoted in NPR, data kept in Nepal.",
    },
  },
  {
    slug: "on-demand",
    name: "On-demand GPUs",
    promise: "Whole H200 NVL GPUs when you need them, by the second.",
    tagline: "Whole GPUs, by the second.",
    summary:
      "Use an NVIDIA H200 NVL when the work needs one and stop when it's done. You pay for the seconds it runs, with a 60-second minimum, in rupees.",
    glyph: "on-demand",
    bestFor: "Experiments, fine-tunes, bursts of training",
    audience: [
      { title: "Data scientists", body: "Start a GPU for an experiment and stop it when you have the answer." },
      { title: "Startups", body: "Big GPUs when you need them, with no contract and no minimum term." },
      { title: "Project teams", body: "A burst of training before a deadline, then back to zero." },
    ],
    examples: [
      "Fine-tuning an open model over a weekend",
      "Testing whether an idea works before committing to it",
      "A one-off training run on a new dataset",
    ],
    billing: "Per second, 60-second minimum",
    commitment: "None",
    steps: [
      { title: "Open your workspace", body: "A notebook or a pipeline, ready when you sign in." },
      { title: "Start on an H200 NVL", body: "One GPU, or several for a bigger job." },
      { title: "Stop, and the meter stops", body: "You pay for the seconds the work ran, in rupees." },
    ],
    features: [
      {
        title: "Billed by the second",
        body: "No rounding up to the hour. Stop the job and the meter stops with it, after a 60-second minimum.",
      },
      {
        title: "141 GB on every GPU",
        body: "Room for large models and long contexts on a single card, at 4.8 TB/s.",
      },
      {
        title: "Notebooks and pipelines",
        body: "JupyterLab, Kubeflow pipelines and Ray jobs, ready in your workspace.",
      },
      {
        title: "No commitment",
        body: "Nothing to reserve and no contract. When the work turns steady, reserved capacity costs less.",
      },
      {
        title: "Close to your data",
        body: "Storage sits beside the GPUs in the same datacentre, so data never crosses a border to be read.",
      },
    ],
    specs: ["gpu.memory", "gpu.bandwidth", "billing.minimum"],
    faq: [
      {
        q: "What is the smallest charge?",
        a: "Sixty seconds. After that you pay for each second the work runs.",
      },
      {
        q: "Can we use more than one GPU?",
        a: "Yes. Ask for the number of GPUs a job needs when you request access, and we plan capacity for it.",
      },
    ],
    meta: {
      title: "On-demand GPUs — NVIDIA H200 NVL by the second",
      description:
        "NVIDIA H200 NVL GPUs in the Kathmandu Valley when you need them, billed per second in NPR with a 60-second minimum.",
    },
  },
  {
    slug: "inferencing",
    name: "Inferencing",
    promise: "Serve models in Nepal with NVIDIA NIM and KServe.",
    tagline: "Your models, served in Nepal.",
    summary:
      "Put models behind an endpoint with NVIDIA NIM microservices and KServe, on GPUs in the Kathmandu Valley. Prompts and answers are processed in Nepal.",
    glyph: "inferencing",
    bestFor: "AI features in production, internal assistants",
    audience: [
      { title: "Banks and finance", body: "Assistants and document AI whose prompts never leave Nepal." },
      { title: "Product teams", body: "Your own model behind a stable endpoint, scaled for your traffic." },
      { title: "Internal IT", body: "Private assistants for staff, on your organisation's own endpoint." },
    ],
    examples: [
      "A staff assistant that answers from internal policies",
      "A fraud score returned with every transaction",
      "Your fine-tuned model serving a customer app",
    ],
    billing: "GPU time or a reserved endpoint, in NPR",
    commitment: "None, or a reserved endpoint",
    steps: [
      { title: "Pick a model", body: "An NVIDIA NIM microservice for a popular open model, or your own." },
      { title: "Deploy an endpoint", body: "With NVIDIA NIM or KServe." },
      { title: "Call it from your app", body: "From inside Nepal, with low latency." },
    ],
    features: [
      {
        title: "NVIDIA NIM microservices",
        body: "Optimised containers for popular open models.",
      },
      {
        title: "Your own models too",
        body: "Serve fine-tuned or custom models with KServe.",
      },
      {
        title: "Familiar APIs",
        body: "NIM language-model endpoints follow the OpenAI API format, so existing client code carries over.",
      },
      {
        title: "Right-sized",
        body: "Smaller models can run on a MIG slice instead of a whole H200 NVL.",
      },
      {
        title: "In-country by design",
        body: "Requests are processed on GPUs inside the Kathmandu Valley, under Nepal's law.",
      },
    ],
    specs: ["gpu.model", "gpu.memory", "place.latency"],
    faq: [
      {
        q: "Which models can we serve?",
        a: "Open models available as NVIDIA NIM microservices, and your own models through KServe. Tell us what you want to run and we confirm it fits.",
      },
      {
        q: "Do prompts leave Nepal?",
        a: "No. Endpoints run on our GPUs in the Kathmandu Valley, so prompts and answers are processed there.",
      },
    ],
    meta: {
      title: "Inferencing — serve AI models in Nepal",
      description:
        "Serve open and custom models with NVIDIA NIM and KServe on NVIDIA H200 NVL GPUs in the Kathmandu Valley. Prompts and answers processed in Nepal.",
    },
  },
  {
    slug: "mig-slicing",
    name: "MIG slicing",
    promise: "Up to seven isolated GPUs from one H200 NVL.",
    tagline: "One H200, up to seven GPUs.",
    summary:
      "NVIDIA Multi-Instance GPU splits one H200 NVL into as many as seven slices, each with its own memory and compute, isolated in hardware. Pay for the slice, not the card.",
    glyph: "mig-slicing",
    bestFor: "Notebooks, teaching, small models",
    audience: [
      { title: "Universities", body: "Give every student an isolated GPU of their own, from one card." },
      { title: "Small models", body: "Serve a compact model on a slice instead of paying for a whole GPU." },
      { title: "Data scientists", body: "A private GPU slice for notebook work, billed by the second." },
    ],
    examples: [
      "A class of students, each with a private GPU slice",
      "A small classification model serving a web app",
      "Day-to-day notebook work on a right-sized GPU",
    ],
    billing: "Per second, per slice",
    commitment: "None",
    steps: [
      { title: "Choose a slice size", body: "From one seventh of an H200 NVL up to the whole card." },
      { title: "Work as on any GPU", body: "Notebooks, training and serving see the slice as a GPU of its own." },
      { title: "Grow when you need to", body: "Move the same work to whole GPUs when it outgrows the slice." },
    ],
    features: [
      {
        title: "Up to seven slices",
        body: "As small as 16.5 GB each, or fewer, larger slices when a job needs more memory.",
      },
      {
        title: "Isolated in hardware",
        body: "Each slice has its own memory and compute. A neighbour's crash or out-of-memory error never reaches yours.",
      },
      {
        title: "Sized to the job",
        body: "Run a notebook or a small model on a slice that fits, so a whole GPU never sits half idle.",
      },
      {
        title: "Made for classrooms",
        body: "Give every student or researcher an isolated GPU of their own, from one card.",
      },
    ],
    specs: ["gpu.migCount", "gpu.migSize", "gpu.memory"],
    faq: [
      {
        q: "What is MIG?",
        a: "Multi-Instance GPU, an NVIDIA feature that partitions one GPU into separate instances, each with dedicated memory and compute.",
      },
      {
        q: "How small can a slice be?",
        a: "One seventh of an H200 NVL: 16.5 GB of memory with its own share of compute.",
      },
    ],
    meta: {
      title: "MIG slicing — up to seven GPUs from one H200 NVL",
      description:
        "Split an NVIDIA H200 NVL into up to seven hardware-isolated GPU slices of 16.5 GB with NVIDIA MIG. Billed per second, per slice, in NPR.",
    },
  },
  {
    slug: "storage",
    name: "Storage",
    promise: "Fast storage beside the GPUs, in Nepal.",
    tagline: "Your data, beside the GPUs.",
    summary:
      "Fast storage in the same datacentre as the GPUs, with S3-compatible object and file access. Datasets, checkpoints and models are kept safe, in Nepal.",
    glyph: "storage",
    bestFor: "Datasets, checkpoints, model weights",
    audience: [
      { title: "Every AI team", body: "Keep data next to the GPUs so jobs start fast and nothing is uploaded twice." },
      { title: "Regulated organisations", body: "Datasets stored in Nepal, isolated from other customers." },
      { title: "Researchers", body: "Large shared datasets read by every member of a lab." },
    ],
    examples: [
      "Years of transaction history kept for model training",
      "Model checkpoints saved during long training runs",
      "A shared library of documents for a Nepali-language model",
    ],
    billing: "By capacity, in NPR",
    commitment: "None",
    steps: [
      { title: "Bring your data", body: "Upload once, with the S3 tools you already use." },
      { title: "Read it from every job", body: "Notebooks, pipelines and endpoints work from the same copy." },
      { title: "Keep what matters", body: "Checkpoints and models stay beside the GPUs, in Nepal." },
    ],
    features: [
      {
        title: "Fast, beside the GPUs",
        body: "Storage in the same datacentre as the GPUs, so jobs read data without a long trip.",
      },
      {
        title: "S3-compatible",
        body: "Object storage that works with the S3 tools and libraries you already have, plus file access.",
      },
      {
        title: "Safe with us",
        body: "Isolated from other customers, and never copied abroad.",
      },
    ],
    specs: ["place.location"],
    faq: [
      {
        q: "Can we use our existing S3 tools?",
        a: "Yes. The object storage is S3-compatible, so the usual command-line tools and SDKs work.",
      },
      {
        q: "Where is the data kept?",
        a: "In our datacentre in Nepal, beside the GPUs.",
      },
    ],
    meta: {
      title: "Storage — S3-compatible, beside the GPUs, in Nepal",
      description:
        "Fast storage beside NVIDIA H200 NVL GPUs in Nepal, with S3-compatible object and file access. Your data is kept safe, in Nepal.",
    },
  },
  {
    slug: "services",
    name: "FDE services",
    promise: "Forward-deployed engineers, working inside your team.",
    tagline: "Our engineers, inside your team.",
    summary:
      "Forward-deployed engineers (FDEs) work alongside your people until the first workload is in production: they scope it with you, build it on your data, connect it to your systems and hand it over.",
    glyph: "services",
    bestFor: "A first production workload, a migration, regulated teams",
    audience: [
      {
        title: "Teams shipping their first AI workload",
        body: "We turn a goal into one scoped use case with a measure of success, and build it with you.",
      },
      {
        title: "Teams moving an existing workload",
        body: "We move training and serving over, benchmark it on our GPUs and check it behaves the same.",
      },
      {
        title: "Regulated organisations",
        body: "We work to your security review: who signs in, what is logged and where the data flows.",
      },
    ],
    examples: [
      "A two-week discovery that ends in one scoped pilot",
      "A fine-tuned model behind an endpoint your application calls",
      "Your models benchmarked on our GPUs before you commit",
      "Sign-in through your identity provider, and logs sent to your security team",
    ],
    billing: "Scoped and quoted before work starts",
    commitment: "Per engagement",
    steps: [
      { title: "Discover", body: "Workshops with your team to choose one workload and agree how success is measured." },
      { title: "Build together", body: "Our engineers work in your project, on your data, with your engineers reviewing." },
      { title: "Hand over", body: "Runbooks, training and a named contact, so your team runs it without us." },
    ],
    features: [
      {
        title: "Discovery and scoping",
        body: "We sit with the people who own the problem, pick one workload worth doing first and write down what done means.",
      },
      {
        title: "Sizing and benchmarking",
        body: "We run your model and your data on our GPUs, then size capacity from what we measured.",
      },
      {
        title: "Build to production",
        body: "Data preparation, fine-tuning, evaluation and serving, built with your team in your workspace.",
      },
      {
        title: "Integration with your systems",
        body: "Sign-in, private connectivity, audit logs and the applications that call the model, connected to what you already run.",
      },
      {
        title: "Migration",
        body: "Training, data and serving moved from another cloud or your own servers, and checked against the original.",
      },
      {
        title: "Enablement and handover",
        body: "Documentation and hands-on sessions, so your engineers can change and operate what we built.",
      },
      {
        title: "A line back to the platform team",
        body: "The engineers on your project are the ones who run the platform, so what you need reaches the people who can change it.",
      },
    ],
    specs: ["place.timezone", "contact.reply"],
    faq: [
      {
        q: "What is a forward-deployed engineer?",
        a: "An engineer who works on your project, with your team and your data, instead of answering tickets from a distance. The work ends when your workload runs in production and your team can operate it.",
      },
      {
        q: "Do we need FDE services to use the GPUs?",
        a: "No. They are there for teams who want help; a team with its own ML engineers may not need them.",
      },
      {
        q: "How long is an engagement?",
        a: "It depends on the workload. Each engagement has a written scope, an end date and a handover, agreed before it starts.",
      },
      {
        q: "How is it priced?",
        a: "Each engagement is scoped and quoted before it starts.",
      },
      {
        q: "Who owns what is built?",
        a: "You do. The models, the code written for your project and the data stay yours.",
      },
    ],
    meta: {
      title: "FDE services — forward-deployed engineers on your AI project",
      description:
        "Forward-deployed engineers from CoreValley work inside your team: discovery, benchmarking, build, integration, migration and handover, scoped and quoted before work starts.",
    },
  },
];

/* ── More products: every catalogue offering gets a page of its own ──────
   Same shape and the same guardrails as the six above: plain words first,
   no counts or capacities, numbers only by fact id. */

export const MORE_PRODUCTS: Product<MoreProductSlug>[] = [
  {
    slug: "fine-tuning",
    name: "Fine-tuning",
    promise: "Adapt open models to your own data.",
    tagline: "A model that knows your work.",
    summary:
      "Teach an open model your organisation's language, documents and rules, then serve it from the same place. Your data and the resulting model stay yours, in Nepal.",
    glyph: "use-cases",
    bestFor: "Models that need your terms, tone or language",
    billing: "GPU time used, per second, in NPR",
    commitment: "None",
    audience: [
      { title: "Banks and finance", body: "A model that understands your products, forms and compliance language." },
      { title: "Public sector", body: "Models tuned to Nepali documents and services, without data leaving the country." },
      { title: "Product teams", body: "A smaller, cheaper model that does one job as well as a big one." },
    ],
    examples: [
      "An assistant that answers from your policy manuals",
      "A classifier for complaints, by product and urgency",
      "A Nepali-language model for your own domain",
    ],
    steps: [
      { title: "Bring your data", body: "Examples of the work, uploaded once to storage beside the GPUs." },
      { title: "Tune an open model", body: "In a notebook or a pipeline, on whole GPUs or slices." },
      { title: "Serve what you made", body: "Put the tuned model behind an endpoint, on the same platform." },
    ],
    features: [
      {
        title: "Start from an open model",
        body: "Begin with a capable open model rather than training from scratch.",
      },
      {
        title: "Notebooks or pipelines",
        body: "Experiment in JupyterLab, then repeat the run as a Kubeflow pipeline.",
      },
      {
        title: "Every run tracked",
        body: "Settings, data versions and results are recorded in MLflow, so you can compare and repeat.",
      },
      {
        title: "Your weights are yours",
        body: "The data you bring and the model you make belong to you. We never use them for anything else.",
      },
      {
        title: "Serve from the same place",
        body: "No export and re-upload: deploy the tuned model with managed inference.",
      },
      {
        title: "Pay by the second",
        body: "Fine-tuning runs on on-demand GPUs, billed per second in rupees.",
      },
    ],
    specs: ["gpu.model", "gpu.memory", "billing.unit"],
    faq: [
      {
        q: "How much data do we need?",
        a: "Often less than people expect: hundreds to a few thousand good examples. We can help you judge yours.",
      },
      {
        q: "Who owns the fine-tuned model?",
        a: "You do. Your data and the resulting weights are yours.",
      },
      {
        q: "Can you do it for us?",
        a: "Yes. Our forward-deployed engineers can plan and run the fine-tune with your team.",
      },
    ],
    meta: {
      title: "Fine-tuning — adapt open models to your data, in Nepal",
      description:
        "Fine-tune open models on your own data on NVIDIA H200 NVL GPUs in the Kathmandu Valley. Every run tracked, your weights stay yours, billed per second in NPR.",
    },
  },
  {
    slug: "platform",
    name: "Platform as a Service",
    promise: "A managed AI workspace, run by us.",
    tagline: "Your AI workspace, ready to use.",
    summary:
      "A private workspace with everything a data team needs to build and run AI: notebooks, pipelines, training and serving. We run the machines, the updates and the security underneath.",
    glyph: "platform",
    bestFor: "Data and AI teams who want to build, not administer",
    billing: "GPU time and storage used, in NPR",
    commitment: "None, or a reserved term",
    audience: [
      { title: "Data teams in banks", body: "Build risk and fraud models on customer data that never leaves Nepal." },
      { title: "Universities and labs", body: "One workspace for a department, with fair GPU access for everyone." },
      { title: "Growing companies", body: "Get a full AI toolset on day one, without hiring people to run servers." },
    ],
    examples: [
      "Fraud and credit-risk models, from notebook to production",
      "A research group sharing GPUs fairly",
      "Nightly retraining of a forecasting model",
    ],
    steps: [
      { title: "Sign in", body: "Your organisation gets its own private workspace." },
      { title: "Build", body: "Notebooks, pipelines and training, on whole GPUs or slices." },
      { title: "Ship", body: "Put models behind endpoints and watch them in the same place." },
    ],
    features: [
      {
        title: "Everything in one place",
        body: "Notebooks, pipelines, training, serving and data tools, ready when you sign in.",
      },
      {
        title: "Private to your organisation",
        body: "Your workspace is isolated from other customers. Only the people you invite can reach it.",
      },
      {
        title: "We run the platform",
        body: "Upgrades, scheduling, monitoring and security are our job. Your team works on models.",
      },
      {
        title: "See use and spend",
        body: "Watch GPU use, job health and cost as they happen, before the invoice arrives.",
      },
      {
        title: "Grows with you",
        body: "Start on a slice of a GPU and move to whole or reserved GPUs without changing tools.",
      },
      {
        title: "Help in Nepal time",
        body: "Engineers in Kathmandu who know the platform because they run it.",
      },
    ],
    specs: ["gpu.model", "place.location", "billing.unit"],
    faq: [
      {
        q: "Do we need Kubernetes skills?",
        a: "No. We run the cluster underneath; your team works in notebooks, pipelines and endpoints.",
      },
      {
        q: "Which tools are included?",
        a: "JupyterLab, Kubeflow, Airflow, Ray, Spark, MLflow, KServe, NVIDIA NIM, Presto, Superset and TensorFlow, among others.",
      },
      {
        q: "Can other customers see our work?",
        a: "No. Each organisation has its own isolated workspace.",
      },
    ],
    meta: {
      title: "Platform as a Service — a managed AI workspace in Nepal",
      description:
        "A private, managed AI workspace with notebooks, pipelines, training and serving on NVIDIA H200 NVL GPUs in the Kathmandu Valley. We run the platform; billed in NPR.",
    },
  },
  {
    slug: "orchestration",
    name: "AI orchestration",
    promise: "Pipelines and scheduled jobs, run for you.",
    tagline: "Work that runs itself.",
    summary:
      "Turn one-off notebook work into pipelines that run on a schedule or on demand: prepare the data, train, check and publish, in order, every time.",
    glyph: "water",
    bestFor: "Repeatable training and data jobs",
    billing: "GPU time used, per second, in NPR",
    commitment: "None",
    audience: [
      { title: "Analytics teams", body: "Refresh models and reports every night without anyone pressing a button." },
      { title: "ML engineers", body: "Spread big jobs across many GPUs with Ray, without managing a cluster." },
      { title: "Operations", body: "Know that every step ran, in order, with a record of what happened." },
    ],
    examples: [
      "Retrain a fraud model every night on the day's transactions",
      "Clean and load new data every morning before work starts",
      "Run a large evaluation across several GPUs at once",
    ],
    steps: [
      { title: "Describe the steps", body: "As a Kubeflow pipeline, an Airflow schedule or a Ray job." },
      { title: "Set when it runs", body: "On a schedule, when new data arrives, or by hand." },
      { title: "Watch it run", body: "Each step's status, logs and results in one view." },
    ],
    features: [
      { title: "Kubeflow pipelines", body: "Chain data preparation, training and checks into one repeatable run." },
      { title: "Airflow scheduling", body: "Run workflows on a timetable, with retries when a step fails." },
      { title: "Ray for scale", body: "Spread work across several GPUs from ordinary Python code." },
      { title: "From notebook to pipeline", body: "Kale turns a working notebook into a pipeline without rewriting it." },
      { title: "Only pay while it runs", body: "GPUs are used for the steps that need them and billed by the second." },
    ],
    specs: ["billing.unit", "billing.minimum", "place.location"],
    faq: [
      {
        q: "Do we have to use all three tools?",
        a: "No. Use whichever fits: Kubeflow for ML pipelines, Airflow for schedules, Ray for distributed work.",
      },
      {
        q: "What happens if a step fails?",
        a: "The run stops at that step, keeps the logs, and can retry or resume from there.",
      },
    ],
    meta: {
      title: "AI orchestration — Kubeflow, Airflow and Ray, run for you",
      description:
        "Pipelines and scheduled AI jobs with Kubeflow, Airflow and Ray on NVIDIA H200 NVL GPUs in Nepal. Repeatable, recorded, billed per second in NPR.",
    },
  },
  {
    slug: "applications",
    name: "Applications",
    promise: "The apps your team opens every day.",
    tagline: "Familiar tools, already installed.",
    summary:
      "JupyterLab, Spark, Presto, Superset and TensorFlow, set up and ready when you sign in. Nothing to install, and every tool works next to your data and the GPUs.",
    glyph: "docs",
    bestFor: "Analysts, data scientists, students",
    billing: "Included with your workspace; GPU time and storage in NPR",
    commitment: "None",
    audience: [
      { title: "Analysts", body: "Query data with SQL and build dashboards without moving it anywhere." },
      { title: "Data scientists", body: "Open a notebook on a GPU in seconds, with the usual libraries ready." },
      { title: "Students and teachers", body: "Everyone in a class gets the same tools, without setup on their laptops." },
    ],
    examples: [
      "A management dashboard of loan performance, refreshed daily",
      "Exploring a new dataset in a notebook on a GPU slice",
      "A semester-long course where every student has a notebook",
    ],
    steps: [
      { title: "Sign in", body: "Your workspace opens with the tools already there." },
      { title: "Open a tool", body: "A notebook, a SQL query or a dashboard." },
      { title: "Work beside your data", body: "Read data from storage in the same datacentre." },
    ],
    features: [
      { title: "JupyterLab", body: "Notebooks on CPUs or GPUs, with the common Python libraries ready." },
      { title: "Spark and Presto", body: "Process large datasets and query them with plain SQL." },
      { title: "Superset dashboards", body: "Charts and dashboards for the people who read the results." },
      { title: "TensorFlow ready", body: "A widely used framework, installed and tested on our GPUs." },
      { title: "Nothing to maintain", body: "We keep the tools updated and working together." },
    ],
    specs: ["place.location", "billing.currency"],
    faq: [
      {
        q: "Can we install our own libraries?",
        a: "Yes. Add the packages your work needs inside your workspace.",
      },
      {
        q: "Do the tools cost extra?",
        a: "The tools come with the workspace. You pay for the GPU time and storage you use.",
      },
    ],
    meta: {
      title: "Applications — JupyterLab, Spark, Superset, ready in Nepal",
      description:
        "JupyterLab, Spark, Presto, Superset and TensorFlow, ready in your CoreValley workspace beside your data and NVIDIA GPUs in Nepal.",
    },
  },
  {
    slug: "modelops",
    name: "ModelOps",
    promise: "Track, tune and register models.",
    tagline: "Know which model is which.",
    summary:
      "Keep a record of every experiment, find the best settings automatically, and register the models you trust before they go live. The paper trail auditors ask for, built in.",
    glyph: "blog",
    bestFor: "Teams running models in production",
    billing: "Included with your workspace; GPU time in NPR",
    commitment: "None",
    audience: [
      { title: "Regulated teams", body: "Show which data and settings produced the model in production." },
      { title: "ML teams", body: "Compare experiments side by side and stop losing good results." },
      { title: "Managers", body: "See which models are live, who approved them and when." },
    ],
    examples: [
      "A model registry with an approval step before go-live",
      "Automatic search for the best training settings overnight",
      "An audit answer: which data trained this model?",
    ],
    steps: [
      { title: "Track", body: "Every run records its settings, data and results in MLflow." },
      { title: "Tune", body: "Katib tries settings for you and reports the best." },
      { title: "Register", body: "Promote the model you trust, with its history attached." },
    ],
    features: [
      { title: "Experiment tracking", body: "MLflow records parameters, metrics and files for every run." },
      { title: "Model registry", body: "Versioned models with stages, from test to production." },
      { title: "Automatic tuning", body: "Katib searches for better settings while you do other work." },
      { title: "Notebooks into pipelines", body: "Kale turns the notebook that worked into a repeatable pipeline." },
      { title: "An audit trail", body: "A clear record of what was trained, on what, and by whom." },
    ],
    specs: ["place.location", "billing.unit"],
    faq: [
      {
        q: "Is this separate from the workspace?",
        a: "No. ModelOps tools are part of your workspace and work with its notebooks and pipelines.",
      },
      {
        q: "Can we keep using our own MLflow habits?",
        a: "Yes. It is standard MLflow, so existing code and habits carry over.",
      },
    ],
    meta: {
      title: "ModelOps — MLflow tracking and registry, Katib tuning, in Nepal",
      description:
        "Track experiments, tune automatically and register models with MLflow, Katib and Kale in your CoreValley workspace in Nepal.",
    },
  },
];

export const ALL_PRODUCTS: Product<AnyProductSlug>[] = [...PRODUCTS, ...MORE_PRODUCTS];

export function productBySlug(slug: string): Product<AnyProductSlug> | undefined {
  return ALL_PRODUCTS.find((p) => p.slug === slug);
}

/* ── The catalogue (/products): Run · Build · Scale ──────────────────────
   Three groups of three, in the language buyers compare clouds in (GPUaaS,
   PaaS, storage), mapped onto what we run, and the engineers beside them
   (CATALOG_FDE). Only what we offer (owner, Dec 2026: serverless APIs,
   Infrastructure as a Service and Network as a Service were removed). No
   counts or capacities (CTO ruling, 14 Oct 2026). */

export type ServiceTag = "GPUaaS" | "PaaS" | "STaaS";

export interface CatalogItem {
  /** Anchor on /products. */
  id: string;
  name: string;
  tag?: ServiceTag;
  glyph: GlyphName;
  /** Its own page: /products/<page>. */
  page: AnyProductSlug;
  line: string;
  includes: string[];
  links: { href: string; label: string }[];
  /** Spans two columns on wide screens. */
  wide?: boolean;
}

export interface CatalogGroup {
  id: "run" | "build" | "scale";
  n: string;
  name: string;
  title: string;
  continuation: string;
  lead: string;
  items: CatalogItem[];
}

export const SERVICE_TAGS: { tag: ServiceTag; label: string; href: string }[] = [
  { tag: "GPUaaS", label: "GPU as a Service", href: "#gpu-as-a-service" },
  { tag: "PaaS", label: "Platform as a Service", href: "#platform-as-a-service" },
  { tag: "STaaS", label: "Storage", href: "#storage" },
];

export const PRODUCT_CATALOG: CatalogGroup[] = [
  {
    id: "run",
    n: "01",
    name: "Run",
    title: "Serve, tune and track models",
    continuation: "in production.",
    lead: "Put open and custom models behind an API your products can call, and keep track of every version.",
    items: [
      {
        id: "managed-inference",
        name: "Managed inference",
        tag: "PaaS",
        glyph: "inferencing",
        page: "inferencing",
        line: "Your own or fine-tuned models behind a dedicated endpoint, run by us.",
        includes: ["NVIDIA NIM and KServe", "Endpoints that grow with your traffic", "On whole GPUs or MIG slices"],
        links: [{ href: "/products/inferencing", label: "Inferencing" }],
      },
      {
        id: "fine-tuning",
        name: "Fine-tuning",
        glyph: "use-cases",
        page: "fine-tuning",
        line: "Adapt an open model to your own data, then serve it from the same place.",
        includes: ["Notebooks and pipelines", "Every run tracked in MLflow", "Your data and weights stay yours"],
        links: [{ href: "/products/fine-tuning", label: "Fine-tuning" }, { href: "/products/on-demand", label: "On-demand GPUs" }],
      },
      {
        id: "modelops",
        name: "ModelOps",
        glyph: "blog",
        page: "modelops",
        line: "Track, tune and register models across their whole life.",
        includes: ["MLflow experiments and model registry", "Katib for tuning", "Kale: notebooks into pipelines"],
        links: [{ href: "/products/modelops", label: "ModelOps" }],
      },
    ],
  },
  {
    id: "build",
    n: "02",
    name: "Build",
    title: "Train, improve and ship",
    continuation: "custom models.",
    lead: "A managed workspace with the tools ML teams already use, ready on day one.",
    items: [
      {
        id: "platform-as-a-service",
        name: "Platform as a Service",
        tag: "PaaS",
        glyph: "platform",
        page: "platform",
        line: "A managed AI workspace. We run the cluster, the scheduling and the upgrades; you work in notebooks, pipelines and endpoints.",
        includes: [
          "Notebooks, pipelines, training and serving in one place",
          "Your own private workspace, isolated from other customers",
          "Monitoring of GPU use, jobs and spend",
          "Engineers in Kathmandu, on Nepal time",
        ],
        links: [{ href: "/products/platform", label: "Platform as a Service" }, { href: "/platform", label: "How the platform works" }],
      },
      {
        id: "orchestration",
        name: "AI orchestration",
        glyph: "water",
        page: "orchestration",
        line: "Pipelines and scheduled jobs, from one notebook to a nightly run.",
        includes: ["Kubeflow pipelines", "Airflow scheduling", "Ray for distributed work"],
        links: [{ href: "/products/orchestration", label: "AI orchestration" }],
      },
      {
        id: "applications",
        name: "Applications",
        glyph: "docs",
        page: "applications",
        line: "The apps your team opens every day, ready when you sign in.",
        includes: ["JupyterLab", "Spark and Presto for data", "Superset dashboards, TensorFlow"],
        links: [{ href: "/products/applications", label: "Applications" }],
      },
    ],
  },
  {
    id: "scale",
    n: "03",
    name: "Scale",
    title: "Run AI workloads",
    continuation: "on NVIDIA H200 NVL.",
    lead: "Whole GPUs, isolated slices and the storage beside them, run in the Kathmandu Valley.",
    items: [
      {
        id: "gpu-as-a-service",
        name: "GPU as a Service",
        tag: "GPUaaS",
        glyph: "hardware",
        page: "on-demand",
        line: "Whole NVIDIA H200 NVL GPUs: on demand by the second, or reserved for a term.",
        includes: [
          `${v("gpu.memory")} of ${v("gpu.memoryType")} on every GPU`,
          "Billed per second, in Nepalese rupees",
          "Reserved GPUs run only your work",
          "A notebook, pipeline or endpoint in minutes",
        ],
        links: [{ href: "/products/on-demand", label: "On-demand GPUs" }, { href: "/products/reserved", label: "Reserved GPUs" }],
      },
      {
        id: "mig-slices",
        name: "MIG slices",
        tag: "GPUaaS",
        glyph: "mig-slicing",
        page: "mig-slicing",
        line: `Up to ${v("gpu.migCount")} isolated GPUs from one H200 NVL. Pay for the slice.`,
        includes: ["Memory and compute isolated in hardware", "Right-sized for inference and classes"],
        links: [{ href: "/products/mig-slicing", label: "MIG slicing" }],
      },
      {
        id: "storage",
        name: "Storage",
        tag: "STaaS",
        glyph: "storage",
        page: "storage",
        line: "S3-compatible object storage and file access, beside the GPUs.",
        includes: [
          "Works with the S3 tools you have",
          "Read by every job, notebook and endpoint",
          "Never copied abroad",
        ],
        links: [{ href: "/products/storage", label: "Storage" }],
      },
    ],
  },
];

/** The engineers beside the catalogue: not a fourth layer, so it stands apart. */
export const CATALOG_FDE: CatalogItem = {
  id: "fde",
  name: "FDE services",
  glyph: "services",
  page: "services",
  line: "Forward-deployed engineers who work inside your team until the workload is in production.",
  includes: ["Discovery, sizing and benchmarking", "Build, integration and migration", "Handover your team can run"],
  links: [{ href: "/products/services", label: "FDE services" }],
};
