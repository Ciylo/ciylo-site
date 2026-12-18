/**
 * The CiyloCore (leadership) and the Ciylotrons (the team).
 * Names and roles come from Ciylo's welcome / performer-of-the-month posts.
 * Portraits: /public/images/team/<slug>.webp (background removed, cropped to 1:1.3).
 */
export type Discipline = "Hardware" | "Software" | "AI" | "Design" | "Growth";

export type Leader = {
  name: string;
  role: string;
  short: string;
  bio: string;
  photo: string;
  linkedin?: string;
  email?: string;
};

export type Ciylotron = {
  slug: string;
  name: string;
  role: string;
  discipline: Discipline;
  /** Extra filters this person also appears under (the card tag shows `discipline`) */
  also?: Discipline[];
  /** Recognition from Ciylo's performer / employee of the month posts */
  honours?: string[];
  /** "cutout" (default): background removed, sits on the gradient. "photo": regular photo, fills the card. */
  portrait?: "cutout" | "photo";
  /** Image file name in /public/images/team (without .webp) when it differs from the slug */
  image?: string;
};

export const leadership: Leader[] = [
  {
    name: "Noraiz Azam",
    role: "Chief Executive Officer",
    short: "CEO",
    bio: "Noraiz leads Ciylo’s strategy and technology direction, shaping secure, AI-native systems for sensitive domains like healthcare, and building the team and culture that let Ciylotrons take ownership of what they make.",
    photo: "/images/leadership/noraiz-v2.webp",
    linkedin: "https://www.linkedin.com/in/noraiz-azam/",
    email: "noraiz@ciylo.com",
  },
  {
    name: "Tosin Omolewu",
    role: "Chief Product Officer",
    short: "CPO",
    bio: "A Fortune 10 product executive with more than two decades driving large-scale platform transformation across Amazon, Microsoft, Comcast and healthcare, Tosin brings enterprise-grade product strategy and operational discipline to every Ciylo build.",
    photo: "/images/leadership/tosin.webp",
    linkedin: "https://www.linkedin.com/in/tosin-omolewu/",
  },
];

export const ciylotrons: Ciylotron[] = [
  { slug: "hassan-ijaz", name: "Hassan Ijaz", role: "Embedded Systems Engineer", discipline: "Hardware", honours: ["Performer of the Month · Sep 2026"] },
  { slug: "suleman-zafar", name: "Suleman Zafar", role: "Hardware & PCB Engineer", discipline: "Hardware", image: "suleman-zafar-v2" },
  { slug: "taimoor-hassan", name: "Taimoor Hassan", role: "Hardware Team Lead", discipline: "Hardware" },
  { slug: "muhammad-kaif", name: "Muhammad Kaif", role: "Embedded Systems Engineer/\nGTM", discipline: "Hardware", also: ["Growth"], image: "muhammad-kaif-portrait-v2" },
  { slug: "asif-shahzad", name: "Asif Shahzad", role: "AI Engineer", discipline: "AI", honours: ["Performer of the Month · Nov 2026", "Performer of the Month · Aug 2026"] },
  { slug: "muhammad-faizan", name: "Muhammad Faizan", role: "AI Engineer", discipline: "AI", honours: ["Performer of the Month · Aug 2026"] },
  { slug: "asad-khalid", name: "Asad Khalid", role: "AI Developer", discipline: "AI", honours: ["Performer of the Month · Jun 2026"] },
  { slug: "hamza-tanveer", name: "Hamza Tanveer", role: "Software Team Lead", discipline: "Software", image: "hamza-tanveer-cutout" },
  { slug: "muhammad-abdullah", name: "Muhammad Abdullah", role: "Full Stack Developer", discipline: "Software", honours: ["Performer of the Month · Oct 2026", "Employee of the Month · Mar 2025"] },
  { slug: "huzaifa", name: "Huzaifa", role: "React Native Developer", discipline: "Software", honours: ["Performer of the Month · Jul 2026", "Employee of the Month · Oct 2025"] },
  { slug: "ashir-mehmood", name: "Ashir Mehmood", role: "Web Developer", discipline: "Software", honours: ["Performer of the Month · Sep 2026", "Employee of the Month · Feb 2025"] },
  { slug: "zaid-tahir", name: "Zaid Tahir", role: "MERN Stack Developer/\nGTM", discipline: "Software", also: ["Growth"], honours: ["Employee of the Month · Dec 2025"] },
  { slug: "mohsin-khan", name: "Mohsin Khan", role: "Software Engineer", discipline: "Software", honours: ["Employee of the Month · Jan 2026"] },
  { slug: "muhammad-ahmad", name: "Muhammad Ahmad", role: "MERN Stack Developer", discipline: "Software" },
  { slug: "abubakar-ahmed", name: "Abubakar Ahmed", role: "Full Stack Software Engineer", discipline: "Software", honours: ["Performer of the Month · Apr 2025"] },
  { slug: "raheel-niaz", name: "Raheel Niaz", role: "QA Software Engineer", discipline: "Software", honours: ["Performer of the Month · Apr 2025"] },
  { slug: "ahsan-ghurki", name: "Ahsan Ghurki", role: "UI/UX Designer", discipline: "Design", image: "ahsan-ghurki-v2" },
  { slug: "mubeen-nadeem", name: "Mubeen Nadeem", role: "UI/UX Designer", discipline: "Design" },
  { slug: "abuzar", name: "Abuzar", role: "Business Developer", discipline: "Growth" },
  { slug: "danish", name: "Danish", role: "Business Developer", discipline: "Growth" },
  { slug: "ahmad-shakeel", name: "Ahmad Shakeel", role: "Senior SEO & GEO Specialist", discipline: "Growth" },
];

export const disciplines: Discipline[] = ["Hardware", "Software", "AI", "Design", "Growth"];

/** What a Ciylotron is: used on About and Careers. */
export const ciylotronTraits = [
  {
    title: "Owns a domain",
    desc: "Every Ciylotron is the go-to person for something, whether that's PCB layout, React Native or SEO, and is trusted to make the calls in it.",
  },
  {
    title: "Thinks beyond the role",
    desc: "Firmware engineers sketch interfaces, designers read datasheets, developers sit in on client calls. Range is how one team ships the device, the data and the app.",
  },
  {
    title: "Leads from any seat",
    desc: "Ideas win on merit, not title. Ciylotrons pitch, prototype and lead their own initiatives, and the best ones become how we work.",
  },
  {
    title: "Shows up for the team",
    desc: "Bugs get squashed together, wins get celebrated together, and nobody climbs a mountain alone, literally, as the Skardu crew can tell you.",
  },
  {
    title: "Represents with pride",
    desc: "Ciylotrons present their work, their company and Pakistan on stages, at competitions and in front of international clients.",
  },
  {
    title: "Makes a difference",
    desc: "From a nurse documenting a visit in minutes to a patient refilling a prescription from bed, we care about the change our work makes.",
  },
];

/** True when a Ciylotron belongs under a discipline filter (main discipline or `also`). */
export const inDiscipline = (p: Ciylotron, d: string) => p.discipline === d || !!p.also?.some((x) => x === d);

/**
 * Senior advisors (confirmed by Kaif 2026-12-18). They work under NDA with their
 * employers, so no names or photos are published. Not counted in site.teamSize.
 */
export const advisors = [
  {
    area: "Hardware",
    title: "Senior Hardware Advisor",
    years: "15+ years",
    focus: "Power electronics and mixed-signal design. Reviews schematics, power trees and layouts before every board release.",
    skills: ["Power design", "Mixed-signal", "DFM"],
    icon: "cpu",
  },
  {
    area: "Hardware",
    title: "Senior Firmware & RF Advisor",
    years: "12+ years",
    focus: "Low-power firmware architecture, RF bring-up and getting products ready for FCC and CE testing.",
    skills: ["Embedded C", "BLE & LoRa", "Certification"],
    icon: "radio",
  },
  {
    area: "Software",
    title: "Senior Software Architect",
    years: "14+ years",
    focus: "Cloud architecture, data models and scale reviews for SaaS and IoT back ends.",
    skills: ["Distributed systems", "Cloud", "Security"],
    icon: "server",
  },
  {
    area: "Software",
    title: "Senior Mobile & Platform Advisor",
    years: "11+ years",
    focus: "Mobile architecture, release engineering and performance for apps that ship to the stores.",
    skills: ["iOS & Android", "CI/CD", "Performance"],
    icon: "smartphone",
  },
] as const;
