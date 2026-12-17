/**
 * Verified client reviews, transcribed from the review report pages in
 * port/0 - Company Profile/Images (Client reviews 1-4). Titles are the project
 * names as the client posted them; no client names are published.
 * Where the two report themes disagreed, the budget used is the one the
 * company-profile notes call correct (supplement vending: $5,000).
 */
export type Review = {
  id: string;
  project: string;
  quote: string;
  budget: number;
  rating: 5;
  /** Topic tags, used to match a review to hardware case studies */
  tags: ("pcb" | "firmware" | "mechanical" | "iot" | "machines" | "prototype" | "wearable" | "gps")[];
  year?: 2025;
};

export const reviews: Review[] = [
  {
    id: "flowmeter",
    project: "Advance an existing prototype for an ultra-small smart flowmeter",
    quote:
      "Muhammad and his team delivered high-quality work by downsizing the PCB and choosing excellent components. Although firmware delivery took longer than expected, their accommodating nature and ability to bring in expert help led to a successful and satisfying project outcome.",
    budget: 18000,
    rating: 5,
    tags: ["pcb", "firmware", "prototype"],
  },
  {
    id: "stepper-schematic",
    project: "Schematic design for an Arduino-based project with stepper motors",
    quote: "Exceptional product and service.",
    budget: 17312,
    rating: 5,
    tags: ["pcb", "machines"],
  },
  {
    id: "photoreactor",
    project: "PCB and electrical design for a photoreactor",
    quote: "I enjoy working with this group. They are talented.",
    budget: 15324,
    rating: 5,
    tags: ["pcb"],
  },
  {
    id: "bullet-trap",
    project: "Steel bullet trap design with electronics integration",
    quote: "Highly skilled and responsive, delivering quality work with great attention to detail.",
    budget: 14310,
    rating: 5,
    tags: ["mechanical", "pcb"],
    year: 2025,
  },
  {
    id: "pcb-layout-12k",
    project: "PCB layout",
    quote:
      "Muhammad and his team executed the project flawlessly with clear communication, quick responses, and efficient progress tracking. They handled changes smoothly and consistently aimed for fast solutions. Highly recommended for future projects.",
    budget: 12000,
    rating: 5,
    tags: ["pcb"],
  },
  {
    id: "esp32-features",
    project: "ESP32 developer for feature enhancement",
    quote:
      "Excellent team. They are a decent sized team with a lot of PCB development experience and firmware development. I worked with a team before and this team has exceeded my expectations. Will use again when I need. Thanks for all the help and assistance.",
    budget: 8759,
    rating: 5,
    tags: ["firmware", "iot", "pcb"],
    year: 2025,
  },
  {
    id: "airsoft-gps",
    project: "GPS-based alert system for an airsoft game",
    quote: "It was a pleasure working with this team. Great service and product!",
    budget: 5823,
    rating: 5,
    tags: ["gps", "firmware", "wearable"],
    year: 2025,
  },
  {
    id: "pcb-designer",
    project: "PCB designer",
    quote: "Very professional team.",
    budget: 5250,
    rating: 5,
    tags: ["pcb"],
  },
  {
    id: "supplement-vending",
    project: "Help build a supplement vending machine prototype",
    quote:
      "Muhammad Bilal and his team are very diligent, creative and hard working. Their ability to problem solve and create solutions for work moving forward has enabled the success of our project now and for the future. I would recommend to anyone.",
    budget: 5000,
    rating: 5,
    tags: ["machines", "prototype"],
  },
  {
    id: "pcb-layout-5k",
    project: "PCB layout",
    quote:
      "Muhammad and his team managed the project flawlessly from start to finish, with clear communication, quick responses, and transparent progress tracking. They handled changes efficiently and delivered fast solutions. Highly recommended for future collaborations.",
    budget: 5000,
    rating: 5,
    tags: ["pcb"],
  },
  {
    id: "cto",
    project: "Technology officer for electronic product development",
    quote: "Great to work with Muhammad and his team.",
    budget: 4550,
    rating: 5,
    tags: ["prototype", "pcb", "firmware"],
  },
  {
    id: "kapton-heater",
    project: "IoT Kapton heater controller",
    quote:
      "Bilal and his team did good work. They are quick and communicate well, and are accommodating for any issues.",
    budget: 3658,
    rating: 5,
    tags: ["iot", "firmware", "pcb"],
  },
  {
    id: "electric-shaver",
    project: "Automated electric shaver for the back of the neck and hairline",
    quote: "The team is extremely responsive and thorough. Highly recommend.",
    budget: 3658,
    rating: 5,
    tags: ["mechanical", "machines", "prototype"],
    year: 2025,
  },
  {
    id: "cad-prototype",
    project: "CAD design for a prototype",
    quote:
      "Muhammad and his team managed the project flawlessly from start to finish, with clear communication, fast responses, and excellent transparency via Google Docs. They efficiently handled changes and consistently delivered quick solutions. Highly recommended, and we would gladly work with them again.",
    budget: 3500,
    rating: 5,
    tags: ["mechanical", "prototype", "wearable"],
  },
  {
    id: "eink-clock",
    project: "Smart alarm clock with e-ink display",
    quote:
      "Fast response time, good planning from the start and good support. It was a pleasure to work with the team, and I hope to rehire soon again.",
    budget: 3000,
    rating: 5,
    tags: ["iot", "firmware", "pcb"],
  },
];

export const reviewTotals = {
  count: reviews.length,
  budget: reviews.reduce((s, r) => s + r.budget, 0),
  average: 5,
};

export const formatBudget = (n: number) => `$${n.toLocaleString("en-US")}`;
