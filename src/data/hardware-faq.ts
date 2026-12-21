/**
 * FAQ for the /hardware landing page (also emitted as FAQPage JSON-LD).
 * Every answer restates facts already published elsewhere on the site:
 * HardwareProof (assurances, engagement models), usp.ts (free head start),
 * services.ts and the case studies. Don't add claims that aren't backed there.
 */
export const hardwareFaqs: { q: string; a: string }[] = [
  {
    q: "Will you sign an NDA before I share my idea?",
    a: "Yes. We sign your NDA, or send our mutual one, before you share a single drawing. Tick the NDA box on the contact form and it comes with our first reply.",
  },
  {
    q: "Who owns the design files and firmware?",
    a: "You do. Schematics, PCB layout, Gerbers, BOM, STEP files and firmware source transfer to you once the work is paid, so you can take them to any manufacturer.",
  },
  {
    q: "What do I get for free before paying?",
    a: "A feasibility check, a rough unit-cost estimate at a few order sizes, a system diagram and spec draft, a clickable app mock with live device data, and a design review if you already have a prototype.",
  },
  {
    q: "How long does a prototype take, and how is it priced?",
    a: "A feasibility sprint takes 1–2 weeks at a fixed fee. A prototype build takes 6–20 weeks at a fixed price against a fixed scope: 40% to start, 60% on delivery. You can also hire a dedicated hardware team billed monthly.",
  },
  {
    q: "Can you get my product certified?",
    a: "We design for certification: layouts reviewed against FCC and CE/UKCA EMC rules, RoHS-compliant BOMs and IPC-A-610 Class 2 assembly notes, plus pre-compliance testing. An accredited lab does the formal testing.",
  },
  {
    q: "I already have a prototype. Can you make it smaller or cheaper?",
    a: "Yes. We review existing hardware and show where it could be cheaper or simpler to make, then redesign it. On MangoCare the cost per band came out at about half the off-the-shelf estimate.",
  },
  {
    q: "Which chips and radios do you design with?",
    a: "Mostly Espressif ESP32, ST STM32 and Nordic nRF52/nRF53, with u-blox GNSS, Semtech LoRa, Quectel LTE-M, Microchip AVR and TI power parts, on FreeRTOS or Zephyr. We pick the part for your cost, power and supply needs, not out of habit.",
  },
  {
    q: "Can you hand the design to my manufacturer?",
    a: "Yes. You get Gerbers, BOM, pick-and-place and STEP files checked against your fab's design rules (JLCPCB, PCBWay or your EMS), and we stay on to support the production hand-off.",
  },
  {
    q: "Do you also build the app and cloud for the device?",
    a: "Yes, and that is the point of Ciylo: the same team builds the Bluetooth or Wi-Fi app, the dashboard and the cloud backend, so the device and the software are designed around each other.",
  },
];
