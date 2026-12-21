/**
 * Problems & Impact, from the Services & Portfolio document (team source of truth).
 * Plain language for non-technical visitors. Every number here is real and from that document.
 */
export type Problem = {
  id: string;
  /** URL of its article: /problems/<slug> */
  slug: string;
  /** Article headline (also the page title) */
  title: string;
  /** One-sentence summary for the article card and meta description */
  summary: string;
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
    slug: "replacing-spreadsheets-with-automated-reporting",
    title: "How we replaced spreadsheets and manual reporting with a platform that runs the formulas itself",
    summary: "Reports built by hand for 400+ schools now take minutes, with every calculation visible and the know-how living in the system instead of one person's head.",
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
    slug: "reading-handwritten-prescriptions-with-ai",
    title: "How we stopped pharmacy staff and doctors from retyping handwriting and paperwork",
    summary: "AI that reads handwritten prescriptions at 99.6% accuracy and checks every medicine against the US drug database, plus clinical notes that write themselves.",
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
    slug: "owning-your-software-instead-of-renting",
    title: "How we moved businesses off rented software and onto systems they own",
    summary: "A security plan, a system plan and a migration plan before any code, then one owned platform that has carried $700k+ in sales.",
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
    slug: "merging-patient-records-from-different-hospitals",
    title: "How we turned conflicting records from many hospitals into one trusted patient record",
    summary: "Matching messy medicine names and duplicate patients across systems, asking the patient when unsure, and logging every merge.",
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
    slug: "shipping-ai-on-sensitive-health-data",
    title: "How we ship AI on health and personal data without the legal risk",
    summary: "Compliant hosting, AI that reads only the user's own verified data, admits uncertainty and never diagnoses or prescribes.",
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
    slug: "turning-interest-into-booked-appointments",
    title: "How we turned form fills that went nowhere into confirmed, booked appointments",
    summary: "Self-serve eligibility, booking on the customer's own time and automatic reminders, so clinics fill slots instead of chasing leads.",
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
    slug: "building-a-product-for-a-niche-industry",
    title: "How we built the first learning platform for chip design, an industry with no product",
    summary: "Cadence's professional tools running in the browser for every student, with nothing to install, and a client that has raised $1.9M+ since.",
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
    slug: "ai-systems-you-can-see-inside",
    title: "How we built AI and reporting systems people can see inside and trust",
    summary: "16 AI agents that work as one team with human sign-off and a full record of every action, plus results that trace back to their source.",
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
    slug: "cutting-wearable-hardware-cost-in-half",
    title: "How we designed a health wristband at about half the off-the-shelf cost",
    summary: "A research phase and spec first, then a wristband designed from scratch, with the same team building the app and the clinic portal.",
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
    slug: "securing-an-ai-built-prototype-before-launch",
    title: "How we audited and rebuilt an insecure AI-built prototype a week before launch",
    summary: "A full security audit of an app built fast with AI tools, every issue documented, then a rebuild in secure, production-ready code.",
    label: "Insecure AI-built prototypes",
    icon: "bug",
    before: "An app built fast with AI tools looks ready, but has security holes that only show with real users, and launch is days away.",
    did: "We audited the whole platform, documented every issue, then rebuilt it in secure, production-ready code.",
    after: ["Safe for real users and real data", "A codebase that can grow"],
    metric: { value: "1 week", label: "Audit and rebuild, before launch" },
    cases: [{ slug: "sdm-collective", name: "SDM Collective" }],
  },
];

export const getProblem = (slug: string) => problems.find((p) => p.slug === slug);
/** Problems a case study solved (shown on that case study's page). */
export const problemsFor = (caseSlug: string) => problems.filter((p) => p.cases.some((c) => c.slug === caseSlug));
/** Date the problem articles were first published (Article JSON-LD and sitemap). */
export const problemsPublished = "2026-12-22";
