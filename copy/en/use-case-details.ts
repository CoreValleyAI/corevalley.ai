/**
 * The longer text of each use case, for its own page (/use-cases/[slug];
 * owner, Dec 2026: every card opens a detailed page). The card's own fields
 * stay in copy/en/use-cases.ts; this adds what a page needs: the work in a
 * few sentences, how it would run as three steps, and what a team brings to
 * start.
 *
 * Same rules as the cards (docs/revamp/04 §4 and the owner review of 14 Oct
 * 2026): plain words, no tool chains or cluster details, no GPU counts, no
 * named customers, no clinical or legal decisions made by a model, and
 * nothing that promises a result. Every page is an illustration of what
 * could be built, never a customer deployment.
 */
export interface UseCaseDetail {
  /** The work, in two or three plain sentences. */
  overview: string;
  /** How it would run, as three steps. */
  steps: { title: string; body: string }[];
  /** What a team brings to start. */
  bring: string[];
  /** A limit worth saying on the page. */
  note?: string;
}

export const USE_CASE_DETAILS: Record<string, UseCaseDetail> = {
  startups: {
    overview:
      "A product team adds AI to what it already sells: a chat assistant, search that understands a question, summaries, or a feature tuned on its own customers' data. The team keeps building the product; the GPUs, the platform and the upgrades are run for it.",
    steps: [
      {
        title: "Start on a slice",
        body: "Try the idea in a notebook on a slice of a GPU, with an open model and a sample of your data.",
      },
      {
        title: "Tune it for your customers",
        body: "Fine-tune the model on your own examples, and compare versions until one is good enough to ship.",
      },
      {
        title: "Serve it from an endpoint",
        body: "Put the model behind an endpoint your product calls, and move to reserved capacity once the traffic is steady.",
      },
    ],
    bring: ["A product with users", "Examples of the task you want done", "An engineer who knows your codebase"],
  },
  "fraud-and-kyc": {
    overview:
      "Every payment is scored as it happens, and the few that look wrong go to an analyst with the reason attached. The same platform reads identity documents and matches names written in different scripts. People decide; the model sorts the queue.",
    steps: [
      {
        title: "Train on your own history",
        body: "Models learn from your past transactions and confirmed cases, on GPUs held for your institution.",
      },
      {
        title: "Score as payments arrive",
        body: "A private endpoint returns a score and a reason for each payment, and holds the doubtful ones for review.",
      },
      {
        title: "Review and retrain",
        body: "Analysts' decisions go back into training, so the model keeps up as fraud patterns change.",
      },
    ],
    bring: [
      "Transaction history with confirmed cases",
      "Your risk and compliance team",
      "The rules a decision must follow",
    ],
    note: "A model flags and explains. The decision to block, report or clear a payment stays with your staff and your policies.",
  },
  universities: {
    overview:
      "A class shares one GPU fairly: each student gets a private, isolated slice in a notebook, and the lab gets whole GPUs when a thesis or a research run needs them. Lecturers set the course up once and reuse it each term.",
    steps: [
      {
        title: "Set up the course",
        body: "We prepare the notebooks, the datasets and a slice for each student before the term starts.",
      },
      {
        title: "Teach on real hardware",
        body: "Students run their own experiments side by side, without waiting on each other or sharing a password.",
      },
      {
        title: "Step up for research",
        body: "Thesis and lab work moves to whole GPUs for the weeks it needs them, on the same account.",
      },
    ],
    bring: [
      "A course outline or research plan",
      "The number of students and the weeks it runs",
      "A lecturer or lab lead as the contact",
    ],
  },
  "voice-ai": {
    overview:
      "A caller speaks Nepali and is understood: the speech becomes text, a model works out what is being asked, and the answer is spoken back in a natural voice. The same pieces write up recorded calls so they can be searched and checked.",
    steps: [
      {
        title: "Tune on your own calls",
        body: "Speech models are adapted to your callers' accents, your product names and the way people ask.",
      },
      {
        title: "Answer in real time",
        body: "Speech to text, the answer and the voice run together on the same GPUs, one step straight after the other.",
      },
      {
        title: "Review what was said",
        body: "Transcripts are kept beside the recordings, for quality checks and for training the next version.",
      },
    ],
    bring: [
      "Recorded calls you are allowed to use",
      "The questions callers ask most",
      "The system your agents work in today",
    ],
  },
  "private-llm": {
    overview:
      "Staff ask a question in plain words and get an answer drawn from the organisation's own documents, with the page it came from. The model and the documents sit together, on capacity held for you.",
    steps: [
      {
        title: "Bring the documents",
        body: "Policies, contracts, manuals and reports are loaded into storage beside the GPUs and prepared for search.",
      },
      {
        title: "Choose and host a model",
        body: "An open model that fits your languages and your documents is served on a private endpoint.",
      },
      {
        title: "Ask, and check the source",
        body: "Each answer points to the pages it used, so a reader can check it before acting on it.",
      },
    ],
    bring: [
      "The documents, and who may see which",
      "A few dozen real questions with good answers",
      "The tool your staff should ask from",
    ],
  },
  "model-training": {
    overview:
      "An open model is taught your data and your language, and what it learns stays with you. Short experiments run on demand; long training runs get capacity reserved for the weeks they take.",
    steps: [
      {
        title: "Prepare the data",
        body: "Your examples are cleaned and stored beside the GPUs, where training can read them quickly.",
      },
      {
        title: "Train and compare",
        body: "Runs are tracked side by side, so you can see which settings and which data made the model better.",
      },
      {
        title: "Keep and serve the result",
        body: "The finished model is yours. Serve it from the same place, or take the weights with you.",
      },
    ],
    bring: [
      "Training examples you have the right to use",
      "A way to tell a good answer from a bad one",
      "Someone who knows the subject, to judge results",
    ],
  },
  "hydropower-forecasting": {
    overview:
      "Years of river, rainfall and generation records become a forecast: how much water arrives, how much power a plant can make, and how much the grid will ask for, hours and days ahead.",
    steps: [
      {
        title: "Gather the records",
        body: "River gauges, rainfall, plant output and demand history are brought together and cleaned.",
      },
      {
        title: "Train the forecast",
        body: "Models learn each river and each season, and are tested against years they have not seen.",
      },
      {
        title: "Run it every day",
        body: "A fresh forecast is ready before the planning meeting, with the range it is unsure about.",
      },
    ],
    bring: [
      "Historic flow, rainfall and generation records",
      "The decisions the forecast should help with",
      "An engineer who knows the plant or the grid",
    ],
    note: "A forecast is a range, not a promise. It supports the people who plan generation and trade; it does not replace them.",
  },
  "public-records": {
    overview:
      "Handwritten registers and scanned files become text that can be searched, and citizens get answers to common questions in plain Nepali. Staff find a record by searching for it, and keep the final say.",
    steps: [
      {
        title: "Scan and read",
        body: "Scanned pages are read by models tuned for handwritten Devanagari, with doubtful words marked for a clerk.",
      },
      {
        title: "Make it searchable",
        body: "Records, circulars and acts go into one search that understands a question, not only a keyword.",
      },
      {
        title: "Answer common questions",
        body: "An assistant answers from the published rules and shows the source, and hands over to staff when unsure.",
      },
    ],
    bring: [
      "Scans, or the records to be scanned",
      "The published rules an answer must come from",
      "The office that owns the records",
    ],
    note: "A realistic first step is public, non-sensitive data.",
  },
  "health-triage": {
    overview:
      "Chest X-rays are sorted so the ones that most need a doctor are read first. The model marks what caught its attention; a radiologist reads the image and makes the call.",
    steps: [
      {
        title: "Validate on local images",
        body: "A model is tested, and tuned where needed, on images from the population it will serve.",
      },
      {
        title: "Sort the reading list",
        body: "New X-rays are scored as they arrive, and the urgent ones move to the top for the radiologist.",
      },
      {
        title: "Check it keeps working",
        body: "The radiologists' findings are compared with the model's flags, month after month.",
      },
    ],
    bring: [
      "De-identified images with radiologists' reports",
      "Ethics approval for the study",
      "A clinical lead who owns the result",
    ],
    note: "Support for clinicians, never a diagnosis. Nothing here replaces a radiologist's reading.",
  },
  "himalayan-hazards": {
    overview:
      "Satellite images are read season after season for change: a glacial lake growing, a slope moving. Flood simulations run on GPUs, so many scenarios can be tried in a season.",
    steps: [
      {
        title: "Collect the images",
        body: "Years of satellite passes over the same valleys are stored beside the GPUs.",
      },
      {
        title: "Find what changed",
        body: "Models outline lakes and slopes in each image and measure how they differ from the last pass.",
      },
      {
        title: "Run the scenarios",
        body: "Flood models are run many times over, for the weeks a season's study takes.",
      },
    ],
    bring: [
      "The region and the seasons to study",
      "Satellite data or the licences to fetch it",
      "A scientist who can judge the output",
    ],
    note: "This is monitoring and research compute. It does not predict earthquakes or any single event.",
  },
  agriculture: {
    overview:
      "A farmer sends a photo of a leaf and gets an answer by voice, in their own language: what the problem is likely to be and what to do next. An agronomist reviews the cases the model is unsure of.",
    steps: [
      {
        title: "Learn local crops",
        body: "Image models are tuned on photos of the crops, pests and diseases found in your districts.",
      },
      {
        title: "Answer by voice",
        body: "The finding is turned into short spoken advice, in the language the farmer asked in.",
      },
      {
        title: "Send hard cases to an expert",
        body: "Photos the model cannot place go to an agronomist, and their answer improves the next version.",
      },
    ],
    bring: [
      "Labelled photos of local crops",
      "Advice an agronomist has approved",
      "The app or phone line farmers already use",
    ],
  },
  "migrant-workers": {
    overview:
      "Before anyone pays a fee, a job offer or contract is read for the signs of fraud: a wage that does not match the role, a missing licence number, a clause that takes the passport. The worker gets a plain explanation; a caseworker sees the detail.",
    steps: [
      {
        title: "Read the document",
        body: "Offers and contracts in several languages are read and turned into the facts that matter.",
      },
      {
        title: "Compare with what is known",
        body: "Those facts are checked against published rules and the patterns of past fraud cases.",
      },
      {
        title: "Explain the result",
        body: "The worker hears what looks fine and what to ask about, and a person follows up on the serious ones.",
      },
    ],
    bring: [
      "Examples of genuine and fraudulent offers",
      "The published rules for recruitment",
      "Caseworkers who handle the follow-up",
    ],
    note: "A warning is a reason to ask questions, not a finding that an offer is fraudulent.",
  },
  telecom: {
    overview:
      "Subscribers get support by voice and chat in Nepali at any hour, scam calls and messages are filtered before they arrive, and the network team is warned early when something starts to drift.",
    steps: [
      {
        title: "Support in Nepali",
        body: "An assistant answers common questions by voice and chat, and passes the rest to an agent with the context.",
      },
      {
        title: "Filter scams",
        body: "Models trained on reported scams score calls and messages, and hold back the likely ones.",
      },
      {
        title: "Watch the network",
        body: "Unusual patterns in network data are flagged to engineers before customers notice.",
      },
    ],
    bring: [
      "Support transcripts and reported scams",
      "Network data the team already collects",
      "The care and network teams",
    ],
  },
  "legal-research": {
    overview:
      "A lawyer or clerk searches rulings in Nepali by what they are about, and gets a short summary of each with its page. Long filings are summarised so a reader knows where to look first.",
    steps: [
      {
        title: "Load the rulings",
        body: "Judgments, statutes and filings are read into storage and prepared for search.",
      },
      {
        title: "Search by meaning",
        body: "A question in plain Nepali finds the rulings that deal with it, not only the ones that share its words.",
      },
      {
        title: "Summarise, with sources",
        body: "Each summary points to the paragraphs it used, so it can be checked against the original.",
      },
    ],
    bring: [
      "The rulings and filings, in any format",
      "Questions lawyers actually ask",
      "A legal reviewer for the first results",
    ],
    note: "A research tool for lawyers and clerks. It does not decide cases or give legal advice.",
  },
  media: {
    overview:
      "Decades of recordings are transcribed and become searchable by what was said. The same team gets help spotting audio and video that has been generated or altered, in local languages.",
    steps: [
      {
        title: "Transcribe the archive",
        body: "Recordings are written down with the speaker and the time, in batches that run overnight.",
      },
      {
        title: "Search what was said",
        body: "Journalists find a quote by its meaning and jump to the moment it was spoken.",
      },
      {
        title: "Check doubtful clips",
        body: "Clips are scored for signs of synthesis, and the result goes to a fact-checker to judge.",
      },
    ],
    bring: [
      "The archive, and the rights to process it",
      "Known genuine and synthetic examples",
      "Editors who make the final call",
    ],
    note: "Detection gives a likelihood, not proof. A person decides what is published.",
  },
  heritage: {
    overview:
      "Old manuscripts in Devanagari, Newar and Tibetan scripts are read from scans and microfilm, so scholars can search across a whole collection instead of one page at a time.",
    steps: [
      {
        title: "Read the scans",
        body: "Models tuned for each script turn page images into text, and mark what they could not read.",
      },
      {
        title: "Correct with scholars",
        body: "Experts fix a sample, and the corrections teach the model the hands and spellings of the collection.",
      },
      {
        title: "Open the collection",
        body: "The text is searchable beside the image of each page, for researchers anywhere.",
      },
    ],
    bring: ["Scans or microfilm images", "A scholar for each script", "The catalogue the collection already has"],
  },
  tourism: {
    overview:
      "A visitor asks in their own language and gets an answer built on local knowledge: which trail is open, where to stay, what a permit costs. The answers come from guides and notices the operator already trusts.",
    steps: [
      {
        title: "Gather local knowledge",
        body: "Guides, trail notices, timetables and booking rules are loaded and kept up to date.",
      },
      {
        title: "Answer in the visitor's language",
        body: "An assistant answers from those sources in the language it was asked in, and shows where the answer came from.",
      },
      {
        title: "Hand over to a person",
        body: "Bookings and anything about safety go to staff, with the conversation so far.",
      },
    ],
    bring: [
      "Your guides, notices and booking rules",
      "The languages your visitors speak",
      "Staff for the questions it should not answer",
    ],
  },
  "ai-agents": {
    overview:
      "An agent takes a task, not a single question: it plans the steps, reads from the systems it is allowed to use, drafts the result and stops for a person wherever you say it must. Reconciling invoices, preparing a customer file or triaging a support queue are typical first jobs.",
    steps: [
      {
        title: "Define the job and its limits",
        body: "List what the agent may read, what it may change, and where a person has to approve.",
      },
      {
        title: "Host the model privately",
        body: "The model the agent thinks with runs on capacity reserved for you, beside the data it works on.",
      },
      {
        title: "Run it with a record",
        body: "Every step the agent takes is logged, so its work can be reviewed and its mistakes traced.",
      },
    ],
    bring: [
      "One task that is done the same way every week",
      "Access to the systems it touches",
      "A person who owns the outcome",
    ],
    note: "Agents make mistakes. Start where a person approves each result, and widen their reach as the record earns it.",
  },
  "code-assistant": {
    overview:
      "Engineers get completion, review and search that know their own repositories and conventions. The model runs on capacity held for the company, so the source code is not sent to a shared public service.",
    steps: [
      {
        title: "Host a code model",
        body: "An open code model is served on a private endpoint your editors and review tools connect to.",
      },
      {
        title: "Teach it your codebase",
        body: "Your repositories are indexed for search, and the model can be tuned on your own code and style.",
      },
      {
        title: "Measure before rolling out",
        body: "A pilot team uses it for a few weeks, and you look at what it helped with before widening it.",
      },
    ],
    bring: [
      "The repositories it should know",
      "The editors and review tools your team uses",
      "A pilot team willing to report back",
    ],
  },
  "video-understanding": {
    overview:
      "Hours of footage become something you can ask questions of: when a loading bay was blocked, which product ran short, where a defect first appeared. Models describe each scene, and a search finds the moments that match.",
    steps: [
      {
        title: "Store and describe",
        body: "Footage is kept beside the GPUs, and models write down what is in each scene as it arrives.",
      },
      {
        title: "Ask in plain words",
        body: "A question returns the matching clips with their times, not a list of files to watch.",
      },
      {
        title: "Count, measure and flag",
        body: "For checks that repeat, a model watches for one thing and raises it to a person.",
      },
    ],
    bring: [
      "Sample footage and the right to process it",
      "The questions you want answered",
      "The team that acts on a flag",
    ],
    note: "Footage that shows people is personal data. Decide what may be processed, and why, before any of it is loaded.",
  },
  "weather-models": {
    overview:
      "A learned weather model produces a forecast in minutes on a GPU. That makes it practical to run the forecast many times and see the spread of outcomes, and to sharpen a coarse global forecast over one region.",
    steps: [
      {
        title: "Start from open models and data",
        body: "Published weather models and public reanalysis data are loaded beside the GPUs.",
      },
      {
        title: "Tune for one region",
        body: "The model is trained further on local station and river records, and tested on seasons it has not seen.",
      },
      {
        title: "Run ensembles",
        body: "Many forecasts are run from slightly different starting points, to show how sure the forecast is.",
      },
    ],
    bring: [
      "The region and the lead time that matter",
      "Local observations to test against",
      "A meteorologist or hydrologist to judge it",
    ],
    note: "Research and decision support. Official warnings remain the job of the responsible weather service.",
  },
  "model-distillation": {
    overview:
      "A large model is good at a task but costly to serve. A small model is trained to copy it on that one task, then compressed so it answers faster, often on a slice of a GPU instead of a whole one.",
    steps: [
      {
        title: "Let the large model teach",
        body: "The large model answers a large set of your real inputs, and its answers become the training data.",
      },
      {
        title: "Train and shrink the small one",
        body: "A small model learns from those answers, and is then reduced in precision to make it lighter.",
      },
      {
        title: "Benchmark both",
        body: "Quality, speed and memory are measured side by side on your own test set before you switch.",
      },
    ],
    bring: [
      "A task with plenty of real inputs",
      "A test set that defines good enough",
      "The response time your product needs",
    ],
    note: "How much smaller a model can get depends on the task. We measure it on your data and do not quote a figure in advance.",
  },
  "model-evaluation": {
    overview:
      "Before a new model or prompt reaches customers, it is run against thousands of test cases: the ordinary ones, the hard ones and the ones it must refuse. The results show what improved, what broke and what needs a person's judgement.",
    steps: [
      {
        title: "Build the test set",
        body: "Real cases, edge cases and the things the model must never do are written down once and kept.",
      },
      {
        title: "Run it on every version",
        body: "Each new model or prompt is tested in a batch, on GPUs taken only for the hours the run needs.",
      },
      {
        title: "Read the failures",
        body: "Scores are kept per version, and doubtful answers go to a reviewer before release.",
      },
    ],
    bring: [
      "Examples of good and bad answers",
      "The rules the model must follow",
      "A reviewer who can judge a doubtful answer",
    ],
  },
};

export function detailFor(slug: string): UseCaseDetail {
  const d = USE_CASE_DETAILS[slug];
  if (!d) throw new Error(`No detail text for use case "${slug}" (copy/en/use-case-details.ts)`);
  return d;
}
