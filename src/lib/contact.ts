export const inquiryTypes = [
  { id: "new-project", label: "New project" },
  { id: "advisory", label: "Advisory (PMF, Due Diligence, Rescue)" },
  { id: "careers", label: "Careers" },
  { id: "partnership", label: "Partnership" },
  { id: "other", label: "Other" },
] as const;

export const inquiryLabels: Record<string, string> = Object.fromEntries(inquiryTypes.map((t) => [t.id, t.label]));

export type ContactDefaults = { inquiry?: string; service?: string; solution?: string; industry?: string };

/** Link that opens the contact form with fields pre-selected. */
export function contactHref(d: ContactDefaults) {
  const p = new URLSearchParams();
  Object.entries(d).forEach(([k, v]) => v && p.set(k, v));
  const qs = p.toString();
  return `/contact${qs ? `?${qs}` : ""}#form`;
}
