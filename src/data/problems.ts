/**
 * Problems & Impact, from the Services & Portfolio document (team source of truth).
 * Plain language for non-technical visitors. Every number here is real and from that document.
 */
export type Problem = {
  id: string;
  /** Short chip label */
  label: string;
  /** Lucide icon name, resolved in the component */
  icon: "sheet" | "pen" | "rent" | "merge" | "shield" | "calendar" | "chip" | "eye" | "watch" | "bug";
  /** The pain, as the customer would say it */
  before: string;
  /** What we did, one or two sentences */
  did: string;
  /** What changed */
  after: string[];
  metric: { value: string; label: string };
  cases: { slug: string; name: string }[];
};

export const problems: Problem[] = [
  {
    id: "spreadsheets",
    label: "Spreadsheets & manual work",
    icon: "sheet",
    before: "Every report built by hand, one client at a time. Only one or two people understand the formulas, and growing means hiring more people to do the same work.",
    did: "We replaced the spreadsheets with a platform that runs the business's own formulas automatically, with every calculation visible.",
    after: ["Reports in minutes, not days", "Knowledge lives in the system, not in one person", "A small team serves far more clients"],
    metric: { value: "Days → minutes", label: "To build a report for 400+ schools" },
    cases: [{ slug: "rtbdata", name: "RTBData" }, { slug: "trialbridge", name: "TrialBridge" }],
  },
  {
    id: "paperwork",
    label: "Handwriting & paperwork",
    icon: "pen",
    before: "Pharmacy staff type in doctors' handwritten prescriptions. Doctors write up notes after every consultation. None of it helps one extra patient.",
    did: "The system reads a photo of a prescription and checks every medicine against the official US drug database. Consultations are transcribed and the clinical notes write themselves.",
    after: ["Staff no longer type prescriptions in", "Doctors don't write notes after the call", "Patients get the key points too"],
    metric: { value: "99.6%", label: "Accuracy on 1,300 real prescriptions" },
    cases: [{ slug: "fireside-pharmacy", name: "Fireside Pharmacy" }, { slug: "ai-medik", name: "AI Medik" }],
  },
  {
    id: "rented-software",
    label: "Renting software you don't own",
    icon: "rent",
    before: "A monthly fee for a system that doesn't fit, separate tools for inventory and orders, no online channel, and too much fear to switch.",
    did: "Before any code, we gave a security plan, a full system plan and a migration plan. Only when the client was confident did we build one system they own.",
    after: ["No more monthly software fees", "Inventory, orders and online sales in one place", "Clients who held back for years finally moved"],
    metric: { value: "$700k+", label: "Sales through the pharmacy's own platform" },
    cases: [{ slug: "fireside-pharmacy", name: "Fireside Pharmacy" }, { slug: "rtbdata", name: "RTBData" }],
  },
  {
    id: "messy-data",
    label: "Data that doesn't agree",
    icon: "merge",
    before: "Records from different hospitals list the same patient as several people and the same medicine several different ways. Nobody has one reliable picture.",
    did: "We built a system that reads every format, matches messy medicine names to the right drug, recognizes the same patient across systems, and asks the patient when it isn't sure.",
    after: ["One trusted record instead of scattered files", "No silent guessing", "Every merge logged"],
    metric: { value: "1 record", label: "From many hospitals and clinics" },
    cases: [{ slug: "medsynciq", name: "MedSyncIQ" }],
  },
  {
    id: "ai-sensitive",
    label: "AI on sensitive data",
    icon: "shield",
    before: "Businesses with health or personal data want AI, but one wrong answer or data leak means legal trouble and lost trust.",
    did: "We build the safeguards in from the start: compliant hosting, AI that only reads the user's own verified data, admits uncertainty, and never diagnoses or prescribes.",
    after: ["AI features shipped that clients would have been too worried to launch", "Security objections answered before they block anything"],
    metric: { value: "HIPAA", label: "Aware infrastructure with a signed BAA" },
    cases: [{ slug: "medsynciq", name: "MedSyncIQ" }, { slug: "ai-medik", name: "AI Medik" }, { slug: "trialbridge", name: "TrialBridge" }],
  },
  {
    id: "interest-to-action",
    label: "Interest that never turns into action",
    icon: "calendar",
    before: "A patient fills in a form and never hears back, while the clinic has empty slots and staff spend their days calling people who don't answer.",
    did: "People check their own eligibility and book on their own time. Only confirmed patients fill a slot, and reminders go out automatically.",
    after: ["Confirmed appointments, not leads to chase", "Answers on the customer's own time", "Automatic reminders at 72, 24 and 2 hours"],
    metric: { value: "1 click", label: "From ranked queue to booked visit" },
    cases: [{ slug: "trialbridge", name: "TrialBridge" }, { slug: "rtbdata", name: "RTBData" }],
  },
  {
    id: "niche",
    label: "No product for a niche industry",
    icon: "chip",
    before: "Chip design students need expensive professional software installed on specific lab machines. No learning platform could bring it into a class.",
    did: "We built a learning platform for chip design with Cadence's professional tools running in the browser, inside the classroom, with nothing to install.",
    after: ["Every student has the right tools on any device", "No lab installations to buy and maintain", "It became the base the company grew from"],
    metric: { value: "$1.9M+", label: "Raised by the client since" },
    cases: [{ slug: "chipmango", name: "ChipMango" }],
  },
  {
    id: "trust",
    label: "Systems nobody can see inside",
    icon: "eye",
    before: "People don't trust results they can't check, and companies pay for enterprise AI subscriptions with little control over what the AI does.",
    did: "A team of AI agents where nothing goes out without a person's sign-off and every action is recorded. Polls and reports where every number can be traced back.",
    after: ["A company-owned AI system instead of enterprise plans", "Already running the client's sales pipeline", "Results people can rely on, question and cite"],
    metric: { value: "16 agents", label: "Working as one team, with human sign-off" },
    cases: [{ slug: "chipmango-ai-agents", name: "ChipMango AI Agents" }, { slug: "anant", name: "Anant" }],
  },
  {
    id: "hardware-cost",
    label: "Hardware too expensive to scale",
    icon: "watch",
    before: "Hospitals would buy health wristbands in bulk, but an off-the-shelf band at that price made the product unviable.",
    did: "After a full research phase and spec, our engineers designed the wristband from scratch, and the same team builds the app and the clinic portal.",
    after: ["Affordable for hospitals buying in volume", "One team owns the device, app and portal"],
    metric: { value: "~50%", label: "Of the off-the-shelf cost per band" },
    cases: [{ slug: "mangocare", name: "MangoCare" }],
  },
  {
    id: "prototypes",
    label: "Insecure AI-built prototypes",
    icon: "bug",
    before: "An app built fast with AI tools looks ready, but has security holes that only show with real users, and launch is days away.",
    did: "We audited the whole platform, documented every issue, then rebuilt it in secure, production-ready code.",
    after: ["Safe for real users and real data", "A codebase that can grow"],
    metric: { value: "1 week", label: "Audit and rebuild, before launch" },
    cases: [{ slug: "sdm-collective", name: "SDM Collective" }],
  },
];
