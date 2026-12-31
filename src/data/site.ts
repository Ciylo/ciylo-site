/** Accepts "example.com" or "https://example.com/" and returns "https://example.com". */
function normaliseUrl(raw: string | undefined, fallback: string) {
  const v = raw?.trim();
  if (!v) return fallback;
  const withProtocol = /^https?:\/\//i.test(v) ? v : `https://${v}`;
  try {
    return new URL(withProtocol).origin;
  } catch {
    return fallback;
  }
}

export const site = {
  name: "Ciylo",
  legalName: "CIYLO (SMC-Private) Limited",
  url: normaliseUrl(process.env.NEXT_PUBLIC_SITE_URL, "https://www.ciylo.com"),
  tagline: "Hardware, firmware, AI and software, built by one team.",
  description:
    "Ciylo is a Lahore-based engineering studio that designs circuit boards, firmware, AI models and the web and mobile software on top, shipped together by one team.",
  email: "info@ciylo.com",
  careersEmail: "careers@ciylo.com",
  /** Role inboxes; all are GoDaddy aliases of noraiz@ciylo.com. */
  inboxes: [
    { label: "New projects", email: "sales@ciylo.com" },
    { label: "Partnerships", email: "partner@ciylo.com" },
    { label: "Existing clients", email: "support@ciylo.com" },
    { label: "Careers", email: "careers@ciylo.com" },
  ],
  /** Main contact number (US; also the WhatsApp line). */
  phone: "+1 (740) 243-6363",
  phoneHref: "tel:+17402436363",
  /** Lahore office number: shown only with the Lahore address. */
  pkPhone: "+92 301 6475925",
  pkPhoneHref: "tel:+923016475925",
  whatsapp: "+1 (740) 243-6363",
  whatsappHref: "https://wa.me/17402436363",
  address: {
    street: "9-A, Aitchison Society",
    city: "Lahore",
    postalCode: "53700",
    country: "Pakistan",
  },
  /** US office (Houston). The Lahore address above stays the main/legal one. */
  usAddress: {
    street: "1800 St. James Place, Suite 105",
    city: "Houston",
    region: "TX",
    postalCode: "77056",
    country: "USA",
  },
  replyTime: "one working day",
  teamSize: 35,
  timezone: "Asia/Karachi",
  /** Static so pages stay fully prerendered (Cache Components). Bump yearly. */
  copyrightYear: 2026,
  stats: [
    { value: 7, suffix: "+", label: "Years building" },
    { value: 300, suffix: "+", label: "Products shipped" },
    { value: 80, suffix: "+", label: "Happy clients" },
    { value: 20, suffix: "+", label: "Industries" },
  ],
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/ciylo" },
    { label: "Instagram", href: "https://www.instagram.com/the_ciylo/" },
  ],
} as const;

export const clients = [
  { name: "ChipMango", logo: "/clients/chipmango.webp", w: 559, h: 96 },
  { name: "Raising the Bar", logo: "/clients/raising-the-bar.webp", w: 301, h: 348, withName: true },
  { name: "Tuqqi", logo: "/clients/tuqqi.svg", w: 97, h: 36 },
  { name: "FleetNurse", logo: "/clients/fleet-nurse.svg", w: 114, h: 40 },
  { name: "Pocket Dentist", logo: "/clients/pocket-dentist.svg", w: 90, h: 48 },
  { name: "Stella Dental", logo: "/clients/stella-dental.svg", w: 40, h: 56, withName: true },
  { name: "neurogazer", logo: "/clients/neurogazer.svg", w: 124, h: 20 },
  { name: "skroote", logo: "/clients/skroote.svg", w: 108, h: 32 },
  { name: "Investment Evolution", logo: "/clients/investment-evolution.svg", w: 128, h: 36 },
] as const;

/** Countries where Ciylo has clients (not offices). lat/lng = capital, for the map. */
export const clientCountries = [
  { name: "USA", code: "US", lat: 38.9, lng: -77.04 },
  { name: "UK", code: "GB", lat: 51.51, lng: -0.13 },
  { name: "Germany", code: "DE", lat: 52.52, lng: 13.4 },
  { name: "France", code: "FR", lat: 48.86, lng: 2.35 },
  { name: "Malta", code: "MT", lat: 35.9, lng: 14.51 },
  { name: "Nigeria", code: "NG", lat: 9.08, lng: 7.4 },
  { name: "KSA", code: "SA", lat: 24.71, lng: 46.68 },
  { name: "UAE", code: "AE", lat: 24.45, lng: 54.38 },
] as const;

/** Offices. `hours` = local open hours [from, to) for the live "in office hours" dot; omit to show the time only. */
export const offices = [
  {
    city: "Lahore",
    country: "Pakistan",
    address: "9-A, Aitchison Society, Lahore 53700",
    phone: "+92 301 6475925",
    phoneHref: "tel:+923016475925",
    timezone: "Asia/Karachi",
    hours: [12, 24],
    hq: true,
  },
  {
    city: "Houston",
    country: "USA",
    address: "1800 St. James Place, Suite 105, Houston, TX 77056",
    phone: "+1 (740) 243-6363",
    phoneHref: "tel:+17402436363",
    timezone: "America/Chicago",
    hq: false,
  },
] as const;

/** Proof points shown in Why Ciylo. */
export const proofPoints = [
  { value: "HW + SW", label: "Hardware + software under one roof" },
  { value: `${site.teamSize}`, label: "Person team of Ciylotrons" },
  { value: `${clientCountries.length}`, label: "Countries with Ciylo clients" },
  { value: "2", label: "International partners for technical support" },
] as const;

/** International partner companies (confirmed by Kaif 2026-12-18). Logos are each company's own, from their websites. */
export const partners = [
  {
    name: "ChipMango",
    url: "https://chipmango.com",
    host: "chipmango.com",
    logo: "/partners/chipmango.webp",
    w: 271,
    h: 58,
    desc: "Semiconductor training, tools and engineering support, from concept to tape-out.",
  },
  {
    name: "Raising the Bar",
    url: "https://www.rtbdata.us",
    host: "rtbdata.us",
    logo: "/partners/raising-the-bar.webp",
    w: 351,
    h: 445,
    desc: "RTB Data & Consulting: assessment-data analytics and reporting that help US schools improve outcomes.",
  },
] as const;

export type NavLink = { label: string; href: string; description?: string };

export const nav = {
  about: [
    { label: "Our Story", href: "/about#story", description: "Seven years of turning ideas into products" },
    { label: "Our Divisions", href: "/about/divisions", description: "Ciylo Software Studio and Ciylo Hardware Lab" },
    { label: "Leadership", href: "/about/leadership", description: "The CiyloCore steering every build" },
    { label: "Teams", href: "/about/teams", description: "Meet the Ciylotrons by discipline" },
    { label: "How We Build", href: "/#process", description: "Six stages, discovery to support" },
    { label: "The Studio", href: "/about#studio", description: "Our Lahore office and lab" },
  ],
  careers: [
    { label: "Life at Ciylo", href: "/careers#life", description: "Creative freedom, real ownership" },
    { label: "Growth", href: "/careers#growth", description: "Learning, mentoring and recognition" },
    { label: "Open Roles", href: "/careers#roles", description: "Hardware, software and growth" },
    { label: "Book a Visit", href: "/contact", description: "Come and see the lab" },
  ],
} satisfies Record<string, NavLink[]>;
