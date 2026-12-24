/**
 * Case studies. Software copy is taken from Ciylo's Figma case-study decks and the
 * previous site. Hardware case studies come from src/data/hardware.ts.
 * Images live in /public/images/work/<slug>/ (cover.webp + 01..NN.webp).
 */
import type { HardwareDetail } from "./hardware";
import { hardwareWork } from "./hardware";
import type { Diagram } from "./diagrams";
import softwareExtra from "./software.json";

export type Industry =
  | "Healthcare"
  | "Pharmacy"
  | "Education"
  | "PropTech & FinTech"
  | "Field Service"
  | "AI & Automation"
  | "Sales & Communication"
  | "Marketplaces"
  | "Safety & Security"
  | "Smart Home & Hospitality"
  | "Wearables & Health"
  | "Energy & Power"
  | "Automation & Robotics"
  | "Logistics & RFID"
  | "Consumer Electronics"
  | "Industrial & Outdoor";

export type CaseStudy = {
  slug: string;
  name: string;
  tagline: string;
  industry: Industry;
  platforms: string[];
  /** Service ids from src/data/services.ts */
  services: string[];
  summary: string;
  intro: string;
  challenge: string;
  approach: string;
  features: { title: string; desc: string }[];
  highlights?: { value: string; label: string }[];
  screens: { src: string; title: string; desc?: string }[];
  cover: string;
  /** How the cover sits in its frame: device renders = contain, raw screenshots = cover */
  coverFit: "contain" | "cover";
  /** Product brand colour, used as a subtle accent on its page */
  accent: string;
  /** Dark or light stage behind device renders */
  stage: "dark" | "light";
  logo?: string;
  featured?: boolean;
  /** Where the product stands today, e.g. "Live" or "In development" */
  status?: string;
  /** Public address of the live product */
  url?: string;
  /** Software platform or physical product (hardware case studies carry `hw`) */
  kind?: "software" | "hardware";
  hw?: HardwareDetail;
  sw?: SoftwareDetail;
};

/** Extra depth for software case studies (content/software/<slug>.json, built into software.json). */
export type SoftwareDetail = {
  outcome: string;
  decisions: { title: string; desc: string }[];
  stack: string[];
  timeline: { phase: string; when: string; desc: string }[];
  deliverables: string[];
  faqs: { q: string; a: string }[];
  architecture: Diagram;
  seoTitle: string;
  seoDescription: string;
};

const w = (slug: string, file: string) => `/images/work/${slug}/${file}.webp`;

const software: CaseStudy[] = [
  {
    slug: "callcom",
    name: "Callcom",
    tagline: "AI voice agents for inbound and outbound calls",
    industry: "Sales & Communication",
    platforms: ["Web app", "SaaS"],
    services: ["ai", "software", "erp-crm", "cloud", "product-development"],
    summary:
      "An AI calling platform whose voice agents run inbound and outbound calls, book meetings and sync every conversation to the CRM.",
    intro:
      "Callcom is an AI-powered calling platform that automates inbound and outbound phone calls using intelligent voice agents. It enables businesses to manage campaigns, handle conversations, book meetings and sync every outcome to the CRM, so a small team can cover thousands of calls a month.",
    challenge:
      "Sales and support teams lose hours to repetitive calls, and every missed call is a missed booking. The goal was a platform where a business can spin up a voice agent, give it a goal and a voice, point it at a list of prospects and let it work, without a call centre.",
    approach:
      "Ciylo delivered the full SaaS: agent creation from templates, campaign configuration for the agent's message, role and language, voice selection and cloning, prospect management with CRM and CSV import, telephony number management, a meeting calendar fed by booked calls, and subscription plans based on minutes and features.",
    features: [
      { title: "AI calling & conversation automation", desc: "Automated inbound and outbound calls with intelligent voice agents." },
      { title: "Campaign management", desc: "Define agent prompts, goals and conversation flows." },
      { title: "Agent & voice control", desc: "Choose or clone voice personalities for calls." },
      { title: "Prospect management", desc: "Import prospects via CRM and CSV, then organise and target contact lists." },
      { title: "Meeting & appointment tracking", desc: "A calendar view of meetings booked through calls." },
      { title: "Third-party integrations", desc: "Sync with CRM tools, calendars and other platforms." },
    ],
    screens: [
      { src: w("callcom", "02"), title: "Dashboard", desc: "Total calls, minutes used and appointments booked at a glance." },
      { src: w("callcom", "03"), title: "Campaign configuration", desc: "Define the agent's message, role and language." },
      { src: w("callcom", "04"), title: "Voice cloning", desc: "Create a realistic AI version of a real person's voice." },
      { src: w("callcom", "05"), title: "Agent creation", desc: "Pick a template, name the agent and go live." },
      { src: w("callcom", "06"), title: "Prospect management", desc: "Import, filter and organise prospects for every campaign." },
      { src: w("callcom", "07"), title: "Phone numbers", desc: "Purchase or import numbers and connect telephony providers." },
      { src: w("callcom", "08"), title: "Appointment scheduling", desc: "Meetings booked by AI calls land in a shared calendar." },
      { src: w("callcom", "09"), title: "CRM integrations", desc: "Automated data syncing, lead management and scheduling." },
      { src: w("callcom", "10"), title: "Demo call", desc: "Hear how the AI sounds and responds in real time." },
      { src: w("callcom", "01"), title: "Mobile landing" },
    ],
    cover: w("callcom", "cover"),
    coverFit: "contain",
    accent: "#6d5dfc",
    stage: "dark",
    logo: "/images/work/case-callcom-logo.svg",
    featured: true,
  },
  {
    slug: "fireside-pharmacy",
    name: "Fireside Pharmacy",
    tagline: "A pharmacy system they own, with online ordering built in",
    industry: "Pharmacy",
    platforms: ["iOS", "Android", "Web"],
    services: ["software", "healthcare", "ai", "modernization", "ecommerce", "consulting", "support"],
    summary: "A complete pharmacy management system for a US pharmacy, built from scratch with e-commerce and the Fireside Rx apps. Over $700k in on-platform sales.",
    intro: "Fireside is a US pharmacy. Ciylo built them a complete pharmacy management system (PMS) from scratch, so they no longer depend on any third-party service to run the pharmacy. It covers prescription uploads, refill requests, transfers from other pharmacies, pharmacist and staff roles, inventory and quantity management, and order processing and fulfilment. Unlike most PMS products, it also has e-commerce built in, on the web and in the Fireside Rx apps for iOS and Android. Ciylo is Fireside's sole development and support partner.",
    challenge: "Fireside ran on a rented third-party PMS: a substantial monthly fee for software that wasn't theirs, inventory managed separately outside it, and no online ordering or app even though customers were asking for one. They had held back from switching because prescriptions and patient records are sensitive health data, and a complete system with pharmacist approval, prescription handling and inventory seemed hard to get right.",
    approach: "We answered the security question first. Before building anything, Fireside got a security plan for keeping patient data protected and encrypted, a step-by-step system plan from prescription upload through pharmacist approval to fulfilment, and a migration plan for moving off the old PMS safely. Only then did we build: full designs in Figma, a web platform, the Fireside Rx apps, and one PMS where inventory sits alongside prescriptions, refills, transfers, orders and online sales.",
    features: [
      { title: "Prescription OCR", desc: "A patient uploads a photo and the system reads the doctor's handwriting, extracting the medicine name, strength and quantity. Tested on 1,300 prescriptions at 99.6% accuracy." },
      { title: "RxNorm drug matching", desc: "RxNorm runs in the background to match every extracted result to the correct drug." },
      { title: "One system for everything", desc: "Pharmacy operations, inventory, patient orders and online sales run on the same platform." },
      { title: "Refills and transfers", desc: "Patients request refills and move prescriptions from other pharmacies without a phone call." },
      { title: "Pharmacist and staff roles", desc: "Pharmacist approval and staff permissions are built into the prescription flow." },
      { title: "Secure AWS hosting", desc: "The platform runs on AWS, with patient data encrypted." },
      { title: "Fireside Rx apps", desc: "Patient apps for iOS and Android, live on the App Store and Google Play." },
    ],
    screens: [
      { src: w("fireside-pharmacy", "s01"), title: "Patient overview", desc: "Patients send prescriptions, order and follow every step of each order." },
      { src: w("fireside-pharmacy", "s02"), title: "Form filled from a photo", desc: "AI reads an uploaded prescription into the form, and a person checks it before sending." },
      { src: w("fireside-pharmacy", "s03"), title: "Daily brief", desc: "Staff start the day knowing what is waiting and what to work on first." },
      { src: w("fireside-pharmacy", "s04"), title: "AI draft reply", desc: "AI prepares a support reply from the customer's records. Staff read, edit and send it." },
      { src: w("fireside-pharmacy", "s05"), title: "My day board", desc: "Every prescription follows one guided path: review, fill, approve, pay and fulfil." },
      { src: w("fireside-pharmacy", "s06"), title: "Pharmacy dashboard", desc: "Orders, transfers and customer questions at a glance." },
      { src: w("fireside-pharmacy", "s07"), title: "Medicine found by scan", desc: "Scanning a printed label opens the right prescription." },
      { src: w("fireside-pharmacy", "s08"), title: "Customer signature", desc: "Delivery staff check the date of birth and collect a signature at handover." },
      { src: w("fireside-pharmacy", "s09"), title: "Transfer request", desc: "New customers move prescriptions from another pharmacy with one online request." },
      { src: w("fireside-pharmacy", "s10"), title: "Store", desc: "Wellness packs and supplies sold next to prescriptions, with monthly packs for repeat orders." },
      { src: w("fireside-pharmacy", "s11"), title: "Order locations", desc: "Where orders go, by state and city." },
      { src: w("fireside-pharmacy", "06"), title: "Fireside Rx app", desc: "Patients request refills and follow their orders on iOS and Android." },
    ],
    cover: w("fireside-pharmacy", "cover"),
    coverFit: "cover",
    accent: "#e5484d",
    stage: "light",
    featured: true,
    status: "Live",
    url: "https://app.firesidepharmacy.com",
  },
  {
    slug: "ai-medik",
    name: "AI Medik",
    tagline: "Online consultations with AI on both sides of the call",
    industry: "Healthcare",
    platforms: ["Web", "iOS", "Android"],
    services: ["ai", "software", "healthcare", "consulting", "product-development"],
    summary: "A doctor and patient booking platform billed at each physician's hourly rate, with AI transcription, SOAP notes, an AI clinician for patients and a clinical co-pilot for doctors.",
    intro: "AI Medik is a doctor and patient booking platform. Patients book online consultations with physicians and specialists and are billed at the physician's hourly rate. Around the booking, the platform handles much of the clinical work of a consultation: transcripts and summaries, SOAP notes, an AI clinician for patients, an AI co-pilot for doctors and DICOM image viewing.",
    challenge: "The founder came to us early in the rise of AI with a clear plan and a network of doctors ready to join. Very few platforms combined online consultant booking with AI tools for both patients and doctors, and any AI facing patients had to stay safe and avoid legal complications.",
    approach: "We worked through the idea with the founder and brainstormed where AI could help both sides, then suggested features well beyond booking and video calls: automatic transcripts and SOAP notes, an AI clinician for patients, an AI co-pilot for doctors that cites medical articles and leaves every decision to the doctor, and DICOM scans that open in the browser.",
    features: [
      { title: "Meeting transcription and summaries", desc: "Every consultation is transcribed, and both the doctor and the patient get the key points at the end of the call." },
      { title: "Automatic SOAP notes", desc: "The platform drafts subjective, objective, assessment and plan notes from each consultation, so doctors don't write them up after the call." },
      { title: "AI clinician for patients", desc: "General guidance only: it never diagnoses or prescribes, points patients to a doctor on the platform, and tells anyone with urgent symptoms to seek emergency care." },
      { title: "AI clinical co-pilot", desc: "The co-pilot reads the case, suggests points to consider with medical articles such as PubMed, and prepares a prescription draft. It is issued only after the doctor reviews and approves it." },
      { title: "DICOM imaging", desc: "X-rays and scans open in the web browser next to the patient's history, where the doctor can zoom in and adjust the picture." },
      { title: "Booking with hourly billing", desc: "Patients book sessions with physicians and are billed at the physician's hourly rate." },
      { title: "AI symptom assessment", desc: "Users enter symptoms and health details and get preliminary insights before booking the right specialist." },
    ],
    screens: [
      { src: w("ai-medik", "s01"), title: "AI Copilot reviews the case", desc: "The assistant reads the case and suggests points to consider, with medical articles." },
      { src: w("ai-medik", "s02"), title: "Sources and a prescription draft", desc: "It prepares a prescription draft. Nothing is issued until the doctor reviews and approves it." },
      { src: w("ai-medik", "s03"), title: "AI guidance chat", desc: "Patients get general guidance in English or Spanish, and a clear next step." },
      { src: w("ai-medik", "s04"), title: "Sources under the answer", desc: "Each answer lists the sources it drew on." },
      { src: w("ai-medik", "s05"), title: "Doctor profile and free times", desc: "Experience, fee and free times, with online booking." },
      { src: w("ai-medik", "s06"), title: "Summary and transcript of a visit", desc: "Video visits get a live transcript, and the summary stays with the appointment." },
      { src: w("ai-medik", "s07"), title: "Patient health record", desc: "Conditions, medicines, allergies, lab files and scans in one history." },
      { src: w("ai-medik", "s08"), title: "Patient home", desc: "Upcoming visits and messages with the doctor in one place." },
      { src: w("ai-medik", "s09"), title: "Digital prescription", desc: "The patient sees the medicines, times and notes, and can download or share them." },
      { src: w("ai-medik", "s10"), title: "Patient home in Spanish", desc: "The same service in English and Spanish." },
    ],
    cover: w("ai-medik", "cover"),
    coverFit: "contain",
    accent: "#00c2b8",
    stage: "light",
    logo: "/images/work/case-ai-madic-logo.svg",
    featured: true,
    status: "Live",
    url: "https://ai-medik.com",
  },
  {
    slug: "trialbridge",
    name: "TrialBridge",
    tagline: "Clinical trial recruitment that ends in a booked visit",
    industry: "Healthcare",
    platforms: ["Web", "Patient portal", "Clinic portal"],
    services: ["ai", "software", "healthcare", "automation", "integrations"],
    summary:
      "Patients see which trials they qualify for and book on their own time. Research clinics get confirmed appointments straight into their calendar, not leads to chase.",
    intro:
      "TrialBridge is a clinical trial recruitment and scheduling platform. Patients find out which trials they qualify for and book appointments on their own time, and research clinics get confirmed appointments straight into their calendar and CTMS. Ciylo built it from the ground up as one workflow with two entry points: patients screen themselves through the patient portal or arrive through a physician referral.",
    challenge:
      "Interest in clinical trials is not the problem. The handoff is. Clinics have open slots but not enough patients who show up, and coordinators spend their days chasing leads by hand. Patients fill out a form and never hear back, and their physician is left out of the loop. Existing tools stop at delivering leads, so the hard work stays with the clinic.",
    approach:
      "Every step is confirmed before it moves forward. The clinic uploads its protocol and diversity targets and AI builds the screener in about 30 minutes. Self-screened patients and physician referrals land in one queue ranked by match score. The coordinator books in one click, which writes to the clinic's calendar and CTMS. Reminders go out by SMS and email at 72 hours, 24 hours and 2 hours, and diversity progress is tracked live.",
    features: [
      { title: "AI protocol parsing", desc: "An LLM reads an uploaded trial protocol and turns it into a custom 5 to 8 question eligibility screener." },
      { title: "Plain-language eligibility", desc: "Patients build a health profile in plain language and see which trials they match, and why a trial doesn't." },
      { title: "Lead scoring", desc: "Coordinators get a ranked queue, so they contact the most likely matches first." },
      { title: "Confirmed-only scheduling", desc: "A slot is only filled when a patient is confirmed, so clinics never hold empty slots for no-shows." },
      { title: "Automatic reminders", desc: "SMS and email reminders at 72 hours, 24 hours and 2 hours, with no coordinator action." },
      { title: "FDA Diversity Action Plan tracking", desc: "Diversity goals set by condition and geography, tracked in real time and turned into sponsor-ready DAP reports." },
      { title: "Physician loop-in", desc: "Patients share a trial with their doctor, who can review it, discuss it and refer them." },
      { title: "Fits existing systems", desc: "Calendar and CTMS write-back, on HIPAA-eligible AWS architecture set up by our team." },
    ],
    screens: [{ src: w("trialbridge", "01"), title: "Landing page", desc: "Patients check eligibility; clinics get confirmed appointments." }],
    cover: w("trialbridge", "cover"),
    coverFit: "cover",
    accent: "#3d6fe0",
    stage: "dark",
    featured: true,
    status: "Live",
    url: "https://thetrialbridge.com",
  },
  {
    slug: "medsynciq",
    name: "MedSyncIQ",
    tagline: "One verified health record from many hospitals",
    industry: "Healthcare",
    platforms: ["Web", "Patient platform"],
    services: ["ai", "software", "healthcare", "data", "integrations", "consulting"],
    summary:
      "A patient-controlled platform that parses EHI exports from Epic and athenahealth, normalizes them and merges them into one golden record, with an AI assistant that reads only that record.",
    intro:
      "MedSyncIQ is a patient-controlled health data platform that brings a patient's records from different hospitals and clinics into one verified record. The patient uploads their EHI exports from Epic and athenahealth, and the system parses and normalizes everything, then merges it into one golden record.",
    challenge:
      "In the US, a patient's records are spread across hospitals and clinics, and every EHR system exports them in its own format. Side by side, the same patient shows up as several people, the same medicine is written several ways, from shorthand to full drug names, and there is no single reliable view of the patient's history. The founder, a physician, identified the problem and chose Ciylo for our healthcare experience.",
    approach:
      "We gave the founder a complete plan, technical and practical, and were open about the complexity of sensitive health data. It covered how records would be parsed, normalized and merged, with uncertain matches going back to the patient; a HIPAA-aware AWS architecture with a signed BAA and FHIR-aligned data models; and an AI assistant kept inside the covered boundary and limited to the patient's own verified record.",
    features: [
      { title: "Medication normalization engine", desc: "Built on RxNorm with a four-level cascade, so \"MTF 500mg BID with food\" and \"METFORMIN HCL 500MG TAB\" resolve to the same drug." },
      { title: "Identity matching (EMPI)", desc: "Recognizes the same patient across systems. Uncertain matches go to the patient to confirm, and every merge is recorded in an audit trail." },
      { title: "AI assistant over your own record", desc: "Patients ask \"What medications am I on?\" or \"When was my last visit?\" in plain English. It reads only the verified record and flags what it isn't sure about." },
      { title: "EHI import", desc: "Parses EHI exports from Epic and athenahealth, whatever format they arrive in." },
      { title: "HIPAA-aware infrastructure", desc: "AWS with a signed BAA, so the AI layer runs inside the covered boundary. FHIR-aligned data models." },
    ],
    screens: [],
    cover: w("medsynciq", "cover"),
    coverFit: "cover",
    accent: "#3b82f6",
    stage: "dark",
    status: "In development",
  },
  {
    slug: "chipmango",
    name: "ChipMango",
    tagline: "The learning platform built for chip design",
    industry: "Education",
    platforms: ["Web", "SaaS", "Multi-tenant"],
    services: ["software", "integrations", "cloud", "consulting", "support"],
    summary:
      "A multi-tenant LMS for semiconductor education with Cadence EDA tools running in the browser. It became ChipMango's first product; the company has since raised over $1.9M.",
    intro:
      "ChipMango is a multi-tenant learning management system for institutes teaching semiconductors and chip design. It comes with ready-made semiconductor modules and has everything expected of a full LMS: instructors, classrooms, quizzes, grades, certificates that a person approves and anyone can check online, and LTI integration with Canvas and Moodle. Ciylo designed, built and runs the platform end to end on AWS, and is ChipMango's sole development and support partner.",
    challenge:
      "There were plenty of LMS platforms, but none built for the semiconductor and chip design industry. General-purpose platforms lacked what chip design teaching needs most: access to EDA tools, which universities normally have to buy and install on lab machines. Students could only practise where the software was installed.",
    approach:
      "We built ChipMango's first product around how semiconductor courses are taught. We partnered with Cadence, installed their EDA tools, including Innovus, on cloud machines, and made them usable inside ChipMango classrooms from the browser. Around that sits a complete multi-tenant LMS on AWS.",
    features: [
      { title: "EDA tools in the cloud", desc: "Cadence tools, including Innovus, run on cloud machines and open from the browser inside the classroom. Students install nothing." },
      { title: "Multi-tenancy", desc: "Each institute's data is kept separate on shared infrastructure, hosted on AWS." },
      { title: "Classrooms and instructors", desc: "Instructors create classrooms, enroll students and run each course from one place." },
      { title: "Ready-made semiconductor modules", desc: "Chip design course content comes built in, so institutes can start teaching right away." },
      { title: "Quizzes, grades and certificates", desc: "Grades are tracked automatically. A person approves each certificate, and employers can check it online." },
      { title: "Canvas and Moodle integration", desc: "Through LTI, institutes bring ChipMango into the system they already use." },
    ],
    screens: [
      { src: w("chipmango", "s01"), title: "Lab steps", desc: "Each classroom can have its own lab. The student reads the steps and opens the lab." },
      { src: w("chipmango", "s02"), title: "Lab desktop in the browser", desc: "A chip design desktop opens in the browser, with no installs on the student's computer." },
      { src: w("chipmango", "s03"), title: "Grade and feedback", desc: "Work is submitted in the same class, and the instructor's grade and feedback come back there." },
      { src: w("chipmango", "s04"), title: "Follow up with a student", desc: "Staff see who needs help and follow up early." },
      { src: w("chipmango", "s05"), title: "Mango AI on a course", desc: "A course assistant explains ideas and suggests what to study next." },
      { src: w("chipmango", "s06"), title: "Results across all classes", desc: "Leaders see completion, quiz scores and students at risk without asking for a report." },
      { src: w("chipmango", "s07"), title: "Draft a quiz with AI", desc: "AI drafts a quiz from a document the instructor uploads." },
      { src: w("chipmango", "s08"), title: "Check the AI questions", desc: "The quiz stays a draft until a person reviews and publishes it." },
      { src: w("chipmango", "s09"), title: "Issued certificate", desc: "A person approves each certificate before it is issued." },
      { src: w("chipmango", "s10"), title: "Public certificate check", desc: "Anyone, such as an employer, can check a certificate online." },
    ],
    cover: w("chipmango", "cover"),
    coverFit: "cover",
    accent: "#2b2bd9",
    stage: "dark",
    logo: "/clients/chipmango.webp",
    featured: true,
    status: "Live",
    url: "https://chipmango.com",
  },
  {
    slug: "rtbdata",
    name: "RTBData",
    tagline: "From hand-built spreadsheets to reports in minutes",
    industry: "Education",
    platforms: ["Web", "Dashboards", "School portal"],
    services: ["data", "modernization", "automation", "software", "consulting"],
    summary:
      "A platform for a US education data consultancy serving 400+ schools. It replaced Excel and PowerPoint, so reporting that took days now takes minutes.",
    intro:
      "RTBData (Raising the Bar) is a US education data consultancy that works with more than 400 schools, analyzing each school's state and interim assessment results so the school can see where students are falling behind. Before Ciylo, the whole operation ran on hand-built Excel spreadsheets and PowerPoint decks, one school at a time. We moved them off that setup completely and built a platform that automates the flow from loading assessment data to the finished report.",
    challenge:
      "Every report was built manually, schools only saw their results when the team visited every few months, and only a few people knew how the formulas worked. RTB's formulas are complex, and both the formulas and the data change every few years. Trusting someone to rebuild them correctly kept RTB on spreadsheets, even after other developers had pitched them.",
    approach:
      "We showed RTB exactly how we would handle the hard parts before they committed: a plan for rebuilding the formulas and keeping them manageable as they change, a safe migration plan for existing data and reports, calculations the team can see into, and a working proof of concept of the finished solution.",
    features: [
      { title: "Multi-school dashboard", desc: "Total students, average scores, students at, above or below grade level, at-risk counts and the weakest subject across assessment periods." },
      { title: "Detailed breakdowns", desc: "By subject and grade, and by learning gains between assessments, with drill-down to individual students." },
      { title: "Target report cards", desc: "A \"what if\" view of the grade a school would reach at its target, with state-style letter grades." },
      { title: "School invite flow", desc: "The admin adds a school by email, and the school logs in anytime to see its results and how it compares with state metrics." },
      { title: "Visible calculations", desc: "The team can see how each number is worked out, so results are never a black box." },
    ],
    screens: [
      { src: w("rtbdata", "s01"), title: "Upload many files at once", desc: "The RTB team drops in a school's test files together, without renaming or sorting them." },
      { src: w("rtbdata", "s02"), title: "Check each file before saving", desc: "The platform finds the test, grade and time of year in each file, and a person confirms." },
      { src: w("rtbdata", "s03"), title: "School report card", desc: "Every report card is reviewed and approved before a school can see it." },
      { src: w("rtbdata", "s04"), title: "School overview", desc: "The estimated grade, the goal and what changed, on one page." },
      { src: w("rtbdata", "s05"), title: "Targets as students", desc: "Where the school is, where it wants to be, and how many students make up the difference." },
      { src: w("rtbdata", "s06"), title: "Target students", desc: "The students who are closest to the next level." },
      { src: w("rtbdata", "s07"), title: "Top three priorities", desc: "Clear rules pick the top three focus areas." },
      { src: w("rtbdata", "s08"), title: "Next steps by category", desc: "Teaching steps and resources for each group of students." },
      { src: w("rtbdata", "s09"), title: "Results for one grade", desc: "From the whole school down to one grade, with changes since the last test." },
      { src: w("rtbdata", "s10"), title: "Resource library", desc: "Videos and guides linked to the results, with personal collections." },
      { src: w("rtbdata", "s11"), title: "RTB team overview", desc: "The whole client list in one place, and which schools need help." },
      { src: w("rtbdata", "s12"), title: "Data Concierge", desc: "A named person to ask, inside the product." },
    ],
    cover: w("rtbdata", "cover-v2"),
    coverFit: "cover",
    accent: "#d4a73a",
    stage: "dark",
    logo: "/clients/raising-the-bar.webp",
    status: "Not public yet",
  },
  {
    slug: "chipmango-ai-agents",
    name: "ChipMango AI Agent System",
    tagline: "16 AI agents that work as one team",
    industry: "AI & Automation",
    platforms: ["Web app", "Multi-agent system"],
    services: ["ai-agents", "ai", "automation", "integrations"],
    summary:
      "A company-owned multi-agent system: 16 agents covering sales, chip design, meetings and project management, with human sign-off and every action tracked.",
    intro:
      "A complete multi-agent system for ChipMango, with 16 agents covering sales, chip design, meetings and project management. All of the agents work together inside the same system, passing tasks and results to one another. It runs in-house at ChipMango today, and ChipMango plans to offer it to other chip design firms.",
    challenge:
      "ChipMango wanted AI that would save their team time and cut costs: their own system built for the way the company works, instead of paying for enterprise AI plans. They also saw a gap in the semiconductor industry: no autonomous AI could take on chip design work while keeping everything it did fully visible.",
    approach:
      "We started by understanding ChipMango's complete work process, then designed 16 agents that work like AI employees on one team. In a system like this, trust, visibility and tracking matter most, so the architecture addressed each from the start: an approval queue before anything leaves the system, a view of what every agent is doing and how it reached its output, and a record of every action, change and plan.",
    features: [
      { title: "Business agents", desc: "Connected to external tools through MCP, they research opportunities, send emails and publish posts for the sales process." },
      { title: "Chip design pipeline", desc: "One agent plans and writes the architecture document, the next writes the code, the next verifies it. Problems go back a stage for revision. Agents can use EDA tools such as Cadence." },
      { title: "Meeting agent", desc: "Joins meetings and extracts the main action points." },
      { title: "Project management agent", desc: "Does project management work through a ClickUp integration." },
      { title: "Agents that work together", desc: "A meeting's action points can be picked up by the project management agent, and so on." },
      { title: "Human sign-off", desc: "Anything an agent wants to send out waits in an approval queue until a person signs it off." },
      { title: "Full tracking", desc: "Every action, change and plan is recorded: what changed, when and by which agent." },
    ],
    screens: [],
    cover: w("chipmango-ai-agents", "cover"),
    coverFit: "cover",
    accent: "#f5a524",
    stage: "dark",
    featured: true,
    status: "In use in-house at ChipMango",
  },
  {
    slug: "sdm-collective",
    name: "SDM Collective",
    tagline: "An AI-built prototype, made secure in one week",
    industry: "Education",
    platforms: ["Web"],
    services: ["prototype-rescue", "cybersecurity", "software"],
    summary:
      "A French tutoring platform built in Lovable, audited for security and rebuilt in production-ready code within a one-week deadline before launch.",
    intro:
      "SDM Collective is a French tutoring platform. The client came to us with a platform built in Lovable that had many security vulnerabilities and the usual problems of an AI-generated codebase, close to launch.",
    challenge:
      "Tools like Lovable let founders build an app fast, and it looks ready. Underneath, the code had security holes and fragile parts that would only show once real users and real data arrived, and there was one week left before launch.",
    approach:
      "We audited the entire platform and documented every vulnerability and issue we found. Then we migrated and rebuilt the whole platform in secure, production-ready code within the one-week deadline, and handed over a clean codebase the client can maintain.",
    features: [
      { title: "Full security audit", desc: "The entire platform audited, with every vulnerability and issue documented." },
      { title: "Rebuilt in one week", desc: "The whole platform migrated and rebuilt in secure, production-ready code before launch." },
      { title: "A codebase they own", desc: "A clean, maintainable codebase that can grow, instead of one that has to be thrown away." },
    ],
    screens: [
      { src: w("sdm-collective", "01"), title: "Home page", desc: "The live platform at sdmcollective.ch: an online staff room for teachers in Switzerland." },
      { src: w("sdm-collective", "02"), title: "The platform", desc: "Anonymous discussion spaces, a marketplace for teaching resources and the founders' own shop, in one place." },
      { src: w("sdm-collective", "03"), title: "Built for teachers", desc: "A safe space where teachers keep ownership of what they create and sell." },
    ],
    cover: w("sdm-collective", "cover-v2"),
    coverFit: "cover",
    accent: "#c4566a",
    stage: "dark",
    status: "Live",
    url: "https://sdmcollective.ch",
  },
  {
    slug: "anant",
    name: "Anant",
    tagline: "What people actually think, on the public record",
    industry: "AI & Automation",
    platforms: ["Web"],
    services: ["software", "data", "cybersecurity", "consulting"],
    summary:
      "A civic opinion polling platform: anonymous voting, results open to scrutiny, and live charts of how opinion moves over time.",
    intro:
      "Anant is an opinion polling platform built as a civic tool. People vote anonymously on polls about politics, policy, elections, media, world affairs and more, and the results build a public, transparent record of what people actually think, instead of what algorithms or the loudest voices online suggest.",
    challenge:
      "A polling platform only works if people trust it. The founder needed a secure, data-heavy platform where every result is open to scrutiny and voter identities stay protected at the same time.",
    approach:
      "We turned the founder's idea into a working product, designed the solution and built the full platform, including a system that gives complete visibility into voting analytics, statistics and the data behind every poll.",
    features: [
      { title: "Voting analytics", desc: "Full visibility into voting stats across every poll, from overall results to how opinion shifts over time." },
      { title: "Fully transparent results", desc: "Every result is open and auditable, so anyone can see the data, question it and cite it." },
      { title: "Anonymous, secure voting", desc: "Accounts are encrypted and results are shown only as aggregated group statistics, so individual votes are never exposed or sold." },
      { title: "Opinion over time", desc: "Featured polls show how public opinion moves over the months, as a live chart." },
      { title: "Discovery and filters", desc: "Polls by topic, with views for trending, latest, high-consensus and most polarized questions." },
      { title: "Creator polls", desc: "Creators launch polls on the topics that matter to them, and users discover and vote." },
    ],
    screens: [
      { src: w("anant", "01"), title: "Opinion over time", desc: "A featured poll's current split and how opinion has moved over the months, as a live chart." },
      { src: w("anant", "02"), title: "Discovery", desc: "Polls by topic, with views for trending, latest, high-consensus and most polarized questions." },
      { src: w("anant", "03"), title: "Anonymous voting", desc: "Results show only after you vote." },
    ],
    cover: w("anant", "cover-v2"),
    coverFit: "cover",
    accent: "#7c5cff",
    stage: "dark",
    status: "Live",
    url: "https://itsanant.com",
  },
  {
    slug: "i-hospice",
    name: "I-Hospice",
    tagline: "Voice-first documentation for hospice nurses",
    industry: "Healthcare",
    platforms: ["iOS", "Android", "Cloud"],
    services: ["ai", "software", "cloud"],
    summary:
      "An AI documentation system that lets hospice nurses record vitals, assessments and care plans by voice, checked in real time and synced to their EMR.",
    intro:
      "I-Hospice is an AI documentation system for hospice agencies, with modules for patient records, care plans, visit notes and team coordination.",
    challenge:
      "Hospice nurses spend a large part of every visit typing into forms. Documentation had to get dramatically faster without losing accuracy or compliance, and it had to fit into the EMR the agency already uses.",
    approach:
      "We built an interview-style mobile app where nurses can document manually or by voice. The AI extracts vital signs, assessments and care-plan details from short recordings, runs real-time quality assurance, and lets the nurse review and edit before syncing to the EMR of the agency's choice.",
    highlights: [
      { value: "<10 min", label: "Full visit documentation" },
      { value: "10 s", label: "To document vital signs" },
      { value: "2 min", label: "To document an assessment" },
      { value: "3 min", label: "To document a care plan" },
    ],
    features: [
      { title: "Voice-enabled interviews", desc: "Interview-style documentation, typed or spoken." },
      { title: "EMR integration", desc: "Real-time quality assurance before syncing with the EMR of your choice." },
      { title: "Referral intake", desc: "Directly ingest incoming referrals from physicians." },
      { title: "IDG care team", desc: "Shared care plans and coordination across the team." },
      { title: "Compliance built in", desc: "Patient data encryption and a low error rate thanks to AI quality checks." },
      { title: "Proactive scheduling", desc: "Cloud-based scheduling and real-time notifications." },
    ],
    screens: [
      { src: w("i-hospice", "cover"), title: "Manual or speech", desc: "Nurses choose how they document every visit." },
      { src: w("i-hospice", "01"), title: "Vital signs by voice", desc: "A 10-second recording fills in the vitals." },
      { src: w("i-hospice", "02"), title: "Recording saved" },
      { src: w("i-hospice", "03"), title: "Heart rate" },
      { src: w("i-hospice", "04"), title: "Blood pressure" },
      { src: w("i-hospice", "05"), title: "Assessment" },
      { src: w("i-hospice", "06"), title: "Care plan" },
      { src: w("i-hospice", "07"), title: "Patients" },
      { src: w("i-hospice", "08"), title: "Encounter form" },
      { src: w("i-hospice", "09"), title: "Care plan detail" },
    ],
    cover: w("i-hospice", "cover"),
    coverFit: "contain",
    accent: "#b0359c",
    stage: "light",
  },
  {
    slug: "verited",
    name: "VeritEd",
    tagline: "Tutoring that unlocks potential",
    industry: "Education",
    platforms: ["Web", "iOS", "Android"],
    services: ["software", "consulting", "product-development"],
    summary:
      "A one-to-one tutoring platform that matches students with tutors, handles booking and messaging, and hands live classes to an integrated virtual classroom.",
    intro:
      "VeritEd is an online tutoring platform that connects students with qualified tutors for personalised, one-on-one learning. It provides tools for booking sessions, real-time communication and virtual classrooms, making academic support flexible, secure and accessible from anywhere.",
    challenge:
      "Students, parents and tutors were juggling separate tools for finding a tutor, scheduling, messaging and running the lesson. VeritEd wanted one place for all of it.",
    approach:
      "We built a central dashboard, secure in-platform messaging, an integrated booking calendar that avoids clashes, and a BrainCert integration that switches users into a live classroom with whiteboards, screen sharing, chat and recordings when a class starts.",
    features: [
      { title: "Tutor and student matching", desc: "Connects students with suitable tutors based on subject needs and availability." },
      { title: "Virtual classroom", desc: "Live tutoring sessions with real-time interaction, powered by BrainCert." },
      { title: "Personalised learning", desc: "One-on-one tutoring tailored to each student's goals and level." },
      { title: "Progress & session management", desc: "Track sessions, learning activity and engagement." },
    ],
    screens: [
      { src: w("verited", "06"), title: "Dashboard", desc: "A real-time summary of tutoring activity and upcoming sessions." },
      { src: w("verited", "03"), title: "Communication", desc: "Secure messaging between students and tutors." },
      { src: w("verited", "05"), title: "Booking & scheduling", desc: "An integrated calendar that avoids scheduling conflicts." },
      { src: w("verited", "07"), title: "Classroom", desc: "Classes switch automatically into BrainCert's live classroom." },
      { src: w("verited", "01"), title: "Mobile app" },
      { src: w("verited", "04"), title: "Mobile chat" },
      { src: w("verited", "02"), title: "On the go" },
    ],
    cover: w("verited", "cover"),
    coverFit: "contain",
    accent: "#0aa5c0",
    stage: "light",
    logo: "/images/work/case-verited-logo.svg",
  },
  {
    slug: "mirra",
    name: "Mirra",
    tagline: "Describe the work, get an AI-powered workflow",
    industry: "AI & Automation",
    platforms: ["Web app", "SaaS"],
    services: ["ai-agents", "ai", "automation", "integrations", "consulting", "product-development"],
    summary: "Turns a plain-language prompt into a complete AI-powered workflow across 300+ integrations, built from a rough founder idea before tools like this were common.",
    intro: "Mirra turned a plain-language prompt into a complete AI-powered workflow. Users described the work they needed done, connected the relevant accounts such as Gmail or Slack, and Mirra handled the rest. Ciylo built it before tools like this were common.",
    challenge: "The founder came to us with a very early idea: an AI system that would do work for people. There was no defined product, feature list or flow yet, and the build had to keep AI and infrastructure costs low enough for a price point that worked for the business.",
    approach: "We worked through the idea with the founder until it had a clear shape, defined the concept of prompt to workflow, designed the full product in Figma, then built and delivered the platform. The system was engineered to keep AI and infrastructure costs low. Alongside the prompt builder, the platform includes a visual workflow builder, agent training from documents and voice recordings, and a marketplace for sharing workflows.",
    features: [
      { title: "Prompt to workflow", desc: "Users describe what they want automated and Mirra builds the workflow." },
      { title: "300+ integrations", desc: "Including Slack, Gmail, Google Calendar and LinkedIn." },
      { title: "Connect and go", desc: "Users only connect the accounts a workflow needs, and Mirra handles the rest." },
      { title: "Workflow marketplace", desc: "Users publish the workflows they build and list them for others on the platform." },
      { title: "Visual agent builder", desc: "Define triggers, add actions, test and publish." },
      { title: "Knowledge-base training", desc: "Teach agents with documents or voice recordings." },
    ],
    screens: [
      { src: w("mirra", "03"), title: "Agent creation", desc: "Visual workflows with triggers, actions and testing." },
      { src: w("mirra", "02"), title: "Marketplace", desc: "Discover, buy or sell ready-made AI agents." },
      { src: w("mirra", "06"), title: "My agents", desc: "Manage, monitor and switch agents on or off." },
      { src: w("mirra", "04"), title: "Training & customisation", desc: "Agents learn from PDFs, text files or audio." },
      { src: w("mirra", "05"), title: "Integrations", desc: "Gmail, Slack, Google Calendar, LinkedIn and more." },
      { src: w("mirra", "01"), title: "Landing page" },
      { src: w("mirra", "07"), title: "Introduction" },
    ],
    cover: w("mirra", "cover"),
    coverFit: "contain",
    accent: "#5ee6b0",
    stage: "dark",
    logo: "/images/work/case-mirra-logo.svg",
    status: "Delivered, no longer live",
  },
  {
    slug: "splitmart",
    name: "SplitMart",
    tagline: "Book local fitness & wellness sessions near you",
    industry: "Marketplaces",
    platforms: ["Web", "iOS", "Android"],
    services: ["ecommerce", "software", "mobile", "ai", "consulting", "product-development"],
    summary:
      "A marketplace and business platform for fitness and wellness: clients find, book and pay for sessions, and businesses run their staff, rooms, clients and earnings.",
    intro:
      "SplitMart is an all-in-one platform that connects trusted local service providers with clients, from discovery and booking to payment and review. It serves independent trainers and also businesses with staff, rooms and several locations.",
    challenge:
      "Independent trainers struggle to be found and to manage bookings, while clients want to find someone nearby they can trust. Both sides needed one simple product.",
    approach: "We refined the business model with the founder before building, then designed the screens and built location-based discovery with search by location and distance, flexible booking (single and group sessions, repeating sessions, packages, memberships, bootcamps, and room or equipment booking), rescheduling and waitlists, trainer listings with drafts and discounts, video consultations, an optional verified badge, payment-release logic, and an AI writer that helps providers write their bio. The apps are live on the App Store and Google Play.",
    features: [
      { title: "Service marketplace", desc: "Trusted local providers, listed and bookable in one place." },
      { title: "Video consultations", desc: "Meet trainers remotely before or instead of in person." },
      { title: "Find providers near you", desc: "Clients search by location and distance." },
      { title: "Multi-channel notifications", desc: "Push notifications in the mobile apps, plus SMS and email." },
      { title: "AI bio writer", desc: "AI helps providers write a professional bio, which they edit before publishing." },
      { title: "Verified badge", desc: "Providers can add an optional verified badge to their profile." },
      { title: "Payment-release logic", desc: "Marketplace payments are released to trainers according to booking status." },
    ],
    screens: [
      { src: w("splitmart", "s01"), title: "Business dashboard", desc: "Locations, staff, rooms, bookings and earnings for the whole business in one place." },
      { src: w("splitmart", "s02"), title: "Resource calendar", desc: "Rooms, saunas and staff time on one calendar, with maintenance blocked out." },
      { src: w("splitmart", "s03"), title: "Room booking page", desc: "Clients book a space as well as a person, and the system finds a room that is free." },
      { src: w("splitmart", "s04"), title: "Ways to buy", desc: "The provider turns on single sessions, packages and memberships for each service." },
      { src: w("splitmart", "s05"), title: "Packages", desc: "Clients pay upfront for a set of sessions at a lower price, then book them when it suits them." },
      { src: w("splitmart", "s06"), title: "Business earnings", desc: "Earnings are held until the session is complete, then shared between the business and its trainer." },
      { src: w("splitmart", "s07"), title: "Bootcamps", desc: "Sell a full programme once and run it for several cohorts, each with its own dates and seats." },
      { src: w("splitmart", "s08"), title: "Clients", desc: "Import clients from a spreadsheet and keep their history together." },
      { src: w("splitmart", "s09"), title: "Repeating sessions", desc: "Clients keep the same time every week, with the whole series in view." },
      { src: w("splitmart", "s10"), title: "Memberships", desc: "Clients pay every month and get sessions each period. They can pause or cancel." },
    ],
    cover: w("splitmart", "cover"),
    coverFit: "contain",
    accent: "#ff7a45",
    stage: "light",
    status: "Live on the App Store and Google Play",
  },
  {
    slug: "keyper",
    name: "Keyper",
    tagline: "Rent now, pay later in Dubai",
    industry: "PropTech & FinTech",
    platforms: ["iOS", "Android", "Web"],
    services: ["software", "ecommerce", "erp-crm", "data"],
    summary:
      "Web and mobile platforms for a rent-now-pay-later service in Dubai: monthly rent for tenants, cash-outs and portfolio insight for owners.",
    intro:
      "Keyper is the smarter way to manage and rent property in Dubai. Property owners can cash out on their tenants' outstanding rent at any time and receive it digitally. Tenants can pay monthly, whatever the landlord's terms, and agents and portfolio managers grow their business on the same platform. Ciylo built features across Keyper's web and mobile platform.",
    challenge:
      "Dubai rents are traditionally paid in one or a few large cheques a year. Keyper's model needed apps that make monthly card payments simple for tenants while giving owners, agents and portfolio managers live visibility of their properties and income.",
    approach:
      "We built tenant and owner experiences across mobile and web: instant access to the portfolio and on-demand services, digital rent collection, rent-now-pay-later instalments by card, portfolio monitoring and valuation, property tracking during development, and listings for yearly rentals with monthly payments.",
    features: [
      { title: "Rent now, pay later", desc: "Tenants pay yearly rent in 12 card instalments." },
      { title: "Digital rent collection", desc: "Owners receive rent digitally and can cash out any time." },
      { title: "Portfolio monitoring", desc: "Real-time reporting and portfolio valuation." },
      { title: "Lease & tenant management", desc: "Leases, maintenance and refurbishment in one place." },
      { title: "Track property under development", desc: "Follow off-plan properties through to handover." },
    ],
    screens: [
      { src: w("keyper", "02"), title: "Rent payments", desc: "Monthly instalments, whatever the landlord's terms." },
      { src: w("keyper", "03"), title: "Portfolio", desc: "Portfolio monitoring and market insight for owners." },
      { src: w("keyper", "04"), title: "Property details" },
      { src: w("keyper", "05"), title: "Calendar" },
      { src: w("keyper", "06"), title: "Web listings", desc: "Yearly rentals, monthly payments." },
      { src: w("keyper", "07"), title: "Property page" },
      { src: w("keyper", "01"), title: "Pay by card" },
      { src: w("keyper", "08"), title: "Track your property" },
    ],
    cover: w("keyper", "cover"),
    coverFit: "contain",
    accent: "#2f6bff",
    stage: "light",
  },
  {
    slug: "tarea",
    name: "Tarea",
    tagline: "Work orders, without the chaos",
    industry: "Field Service",
    platforms: ["Web app", "SaaS"],
    services: ["software", "erp-crm", "data"],
    summary:
      "A work-order platform for field and facility teams: recurring tasks, photo logs, QR codes, vendor chat and clear analytics.",
    intro:
      "Tarea.io is a work-order and task-management platform for facility and field-service teams. Managers assign and schedule work, crews document it with photos and checklists, and clients and vendors stay in the loop inside each task.",
    challenge:
      "Field work lives across spreadsheets, WhatsApp threads and photos on personal phones, so overdue tasks slip and proof of work goes missing. Tarea needed one system of record that crews actually use.",
    approach:
      "We built a dashboard of daily and overdue tasks with assignment and recurrence, client calendars, work orders with photos, checklists, logs and downloadable QR codes, a time-stamped photo gallery, real-time client and vendor chat per task, search, and analytics segmented by date and status.",
    features: [
      { title: "Task dashboard", desc: "Daily and overdue tasks, assignment, recurrence and progress." },
      { title: "Work-order detail", desc: "Photos, checklists, logs, messages and a downloadable QR code." },
      { title: "Photo evidence", desc: "Every photo tagged with upload time and employee identity." },
      { title: "Client & vendor chat", desc: "Real-time messaging inside each task." },
      { title: "Analytics & reporting", desc: "Charts by date and status: in progress, done, overdue." },
    ],
    screens: [
      { src: w("tarea", "01"), title: "Analytics", desc: "Work segmented by date and status." },
      { src: w("tarea", "02"), title: "Calendar", desc: "A weekly agenda per client." },
      { src: w("tarea", "03"), title: "Work order", desc: "Photos, checklists, logs and a QR code." },
      { src: w("tarea", "04"), title: "Photo gallery", desc: "Tagged with upload time and employee." },
      { src: w("tarea", "05"), title: "Client & vendor chat" },
      { src: w("tarea", "06"), title: "Create work order" },
      { src: w("tarea", "07"), title: "Manage vendors" },
    ],
    cover: w("tarea", "cover"),
    coverFit: "cover",
    accent: "#3b82f6",
    stage: "light",
  },
  {
    slug: "i-health",
    name: "I-Health",
    tagline: "A holistic system for healthcare professionals",
    industry: "Healthcare",
    platforms: ["Web app", "Cloud"],
    services: ["software", "erp-crm", "ai", "data", "cloud"],
    summary:
      "A hospital management system for doctors, patients, departments and appointments, with an AI consultant and data-driven insights.",
    intro:
      "I-Health is a cloud hospital management system with modules for doctors, appointments, patients and departments.",
    challenge:
      "Hospitals run on disconnected schedules, paper histories and phone-based booking. I-Health needed to bring doctors, patients and departments into one secure, cloud-based system.",
    approach:
      "We built physician schedules and profiles, complete patient records and histories, department management, appointment booking with proactive scheduling that avoids conflicts, invoices and mail, an AI consultant with symptom selection and video calls, and real-time notifications.",
    features: [
      { title: "Doctors", desc: "Physician schedules, availability and profiles in one place." },
      { title: "Patients", desc: "Full records, history and care plans." },
      { title: "Appointments", desc: "Efficient booking, tracking and reminders with proactive scheduling." },
      { title: "AI consultant", desc: "Symptom selection and video consultation inside the system." },
      { title: "Security & compliance", desc: "Patient data encryption and ongoing monitoring." },
    ],
    screens: [
      { src: w("i-health", "01"), title: "Doctors' calendar" },
      { src: w("i-health", "02"), title: "AI consultant", desc: "Symptom picker and video consultation." },
      { src: w("i-health", "03"), title: "Statistics" },
      { src: w("i-health", "04"), title: "Patient history" },
      { src: w("i-health", "05"), title: "Doctor profile" },
      { src: w("i-health", "06"), title: "Appointments" },
      { src: w("i-health", "07"), title: "Departments" },
      { src: w("i-health", "08"), title: "Book an appointment" },
    ],
    cover: w("i-health", "cover"),
    coverFit: "cover",
    accent: "#5b8c6e",
    stage: "light",
  },
];

/**
 * All case studies. Hardware and software alternate so the grid reads as one
 * engineering company, not two lists glued together.
 */
type SwRaw = Omit<SoftwareDetail, "architecture"> & { highlights: { value: string; label: string }[]; architecture: Omit<Diagram, "id"> };
const extra = softwareExtra as unknown as Record<string, SwRaw>;
const sw = software.map((c) => {
  const x = extra[c.slug];
  if (!x) return { ...c, kind: "software" as const };
  return {
    ...c,
    kind: "software" as const,
    highlights: c.highlights ?? x.highlights,
    sw: {
      outcome: x.outcome,
      decisions: x.decisions,
      stack: x.stack,
      timeline: x.timeline,
      deliverables: x.deliverables,
      faqs: x.faqs,
      architecture: { id: `${c.slug}-architecture`, ...x.architecture },
      seoTitle: x.seoTitle,
      seoDescription: x.seoDescription,
    },
  };
});
export const work: CaseStudy[] = (() => {
  const out: CaseStudy[] = [];
  const hw = [...hardwareWork];
  const s2 = [...sw];
  while (hw.length || s2.length) {
    if (hw.length) out.push(hw.shift()!);
    if (hw.length) out.push(hw.shift()!);
    if (s2.length) out.push(s2.shift()!);
  }
  return out;
})();

export const getWork = (slug: string) => work.find((c) => c.slug === slug);
export const industries = Array.from(new Set(work.map((c) => c.industry)));
