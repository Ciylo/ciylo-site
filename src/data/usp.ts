/**
 * Unique selling points, from the Services & Portfolio document (team source of truth).
 */

/** What clients get free before they pay anything. */
export const freeOffers = {
  title: "Free before you pay anything",
  intro: "Most agencies ask for a contract before they show any real work. We do the early work for free, so you see real value before you commit.",
  tracks: [
    {
      id: "software",
      name: "Software builds",
      lead: "A free proof of concept",
      steps: [
        { title: "Brainstorm together", desc: "We learn how the business runs today and where time, money or customers are being lost." },
        { title: "Pin down the real problem", desc: "Named clearly, in business terms, so we agree on what we're solving and why it matters." },
        { title: "Visualize the solution", desc: "The flow, the key screens and how it fits into your day." },
        { title: "A working proof of concept", desc: "A small working version you can try with your own example." },
      ],
      paid: "The full build",
      proof: { text: "RTBData saw a working proof of concept before committing to the full platform.", slug: "rtbdata" },
    },
    {
      id: "hardware",
      name: "Hardware builds",
      lead: "A free head start",
      steps: [
        { title: "Feasibility check", desc: "Can it be built, which sensors and chips it needs, and where the main risks are." },
        { title: "Unit-cost estimate", desc: "A rough parts list and cost per unit at a few order sizes. Final prices depend on supplier quotes." },
        { title: "System diagram and spec draft", desc: "How device, firmware, app and cloud fit together, in a short spec you can share." },
        { title: "App mock with live device data", desc: "A clickable app or dashboard showing what users would see." },
        { title: "Design review of existing hardware", desc: "Already have a prototype? We show where it could be cheaper or simpler to make." },
      ],
      paid: "The physical prototype and the full build",
      proof: { text: "On MangoCare, research and a detailed spec came first, then a cost per band of about half the off-the-shelf estimate.", slug: "mangocare" },
    },
  ],
} as const;

/** What else sets Ciylo apart, with where we've done it. */
export const differentiators: { title: string; desc: string; appliesTo: string; proof: string }[] = [
  {
    title: "One in-house team, from idea to device",
    appliesTo: "Software and hardware",
    desc: "Design, development, AI, cloud, QA and project management are all in-house, along with a PCB engineer and an embedded systems engineer. One team, not a chain of vendors.",
    proof: "MangoCare: one team built the band, its firmware, the Bluetooth app and the clinic portal.",
  },
  {
    title: "Built for sensitive and regulated data",
    appliesTo: "Software and hardware",
    desc: "HIPAA-aware AWS with a signed BAA, FHIR-aligned data, medicines checked against RxNorm, and patient-facing AI that never diagnoses or prescribes.",
    proof: "Fireside Pharmacy, AI Medik, MedSyncIQ, TrialBridge and MangoCare.",
  },
  {
    title: "A full plan before any code",
    appliesTo: "Software",
    desc: "Before the build, you get a security plan, a full system plan and a migration plan, so switching systems stops feeling risky.",
    proof: "Fireside Pharmacy and RTBData both made the move after years of holding back.",
  },
  {
    title: "AI you can see inside and control",
    appliesTo: "Software",
    desc: "A person signs off before anything important goes out, every action is recorded, and the AI flags what it isn't sure about.",
    proof: "The ChipMango AI Agent System and MedSyncIQ.",
  },
  {
    title: "Comfortable building what doesn't exist yet",
    appliesTo: "Software",
    desc: "When there's no off-the-shelf product for an industry, we build the first one.",
    proof: "ChipMango: the first learning platform made for chip design.",
  },
  {
    title: "You own what we build",
    appliesTo: "Software",
    desc: "No renting software every month. At handover you get a clean, maintainable codebase.",
    proof: "Fireside Pharmacy owns its system outright. SDM Collective got a clean, secure codebase.",
  },
  {
    title: "A long-term partner after launch",
    appliesTo: "Software",
    desc: "We stay on as the main development team, adding features and new modules as the business grows.",
    proof: "Sole development and support partner to Fireside Pharmacy and ChipMango.",
  },
];
