export type PolicyTableData = { headers: string[]; rows: string[][] };

export type ConditionGrade = {
  name: string;
  tagline: string;
  description: string;
  features: string[];
  // Accent colour, best -> most worn. Mirrors the dots on the About page.
  tone: string;
};

export const guideIntro = [
  "At Techno Vision, every refurbished device we sell is professionally tested, fully inspected, and verified to be in complete working order before it reaches you. We operate a transparent, six-tier grading system so you always know exactly what to expect, from the cosmetic condition of the device right through to its performance.",
  "Our grading system relates primarily to cosmetic condition unless explicitly stated otherwise in the individual product listing. Regardless of grade, all products are sold as fully functional unless a specific limitation is disclosed. Actual cosmetic wear may vary slightly within each grade, and detailed product-level photographs are provided wherever possible.",
  "Use the guide below to find the right condition for your needs and budget.",
];

export const quickReferenceTable: PolicyTableData = {
  headers: ["Condition", "Cosmetic Appearance", "Best For"],
  rows: [
    [
      "New",
      "Unused: no signs of use",
      "Those wanting new-quality at refurbished prices",
    ],
    [
      "Like New",
      "Virtually flawless: barely perceptible handling marks",
      "Buyers seeking near-new quality",
    ],
    [
      "Very Good",
      "Minimal use: light scratches hard to notice",
      "Great all-round choice for quality & value",
    ],
    [
      "Good",
      "Some moderate wear: few visible scratches and scuffs",
      "Performance-first buyers, cosmetics secondary",
    ],
    [
      "Fair",
      "Heavy wear: dents, scuffs, discolouration",
      "Budget-conscious buyers prioritising function",
    ],
    [
      "Stallone",
      "Substantial wear: battle-hardened appearance",
      "Maximum savings, functionality over looks",
    ],
  ],
};

export const grades: ConditionGrade[] = [
  {
    name: "New",
    tagline: "Unused. Ready to perform.",
    description:
      "Our New condition products are unused and in pristine condition, equivalent to buying brand new. In some cases, the original manufacturer's seal may have been carefully removed for the purpose of inspection, testing, quality assurance, or refurbishment processing. The device shows no signs of previous use whatsoever and performs exactly as a new unit would. Products may be supplied in original manufacturer packaging or in replacement packaging.",
    features: [
      "No signs of previous use, cosmetically flawless",
      "Professionally inspected and fully tested before dispatch",
      "May include original or quality replacement packaging",
      "Manufacturer seal may have been removed for QC purposes",
      "Ideal for buyers seeking a new-quality device at a refurbished price",
    ],
    tone: "bg-success",
  },
  {
    name: "Like New",
    tagline: "Virtually flawless. Indistinguishable from new.",
    description:
      "Like New products are in exceptional cosmetic condition, showing little to no visible signs of prior use. These devices may carry the faintest handling marks under close inspection, but to all practical appearances they look and feel brand new. Each item is fully tested and verified to be in perfect working order before leaving our facility.",
    features: [
      "Minimal to no visible signs of use",
      "Any handling marks are barely perceptible under close inspection",
      "Screen is clear and free from scratches",
      "Fully tested and in perfect working condition",
      "An excellent choice for buyers who want near-new quality at a lower price",
    ],
    tone: "bg-success/60",
  },
  {
    name: "Very Good",
    tagline: "Light use. Excellent performance. Great value.",
    description:
      "Very Good condition products show only minimal signs of previous use. You may notice a few very light surface scratches or minor marks upon close examination, but these are difficult to see during normal, everyday use. The screen is generally clear and free from noticeable scratches when the display is switched on. All items in this condition are fully tested and confirmed to be in excellent working order.",
    features: [
      "Minimal signs of previous use",
      "May have very light surface scratches, difficult to notice in normal use",
      "Screen generally clear with no distracting marks when powered on",
      "Fully tested and in excellent working condition",
      "A popular choice: premium quality at a significantly reduced price",
    ],
    tone: "bg-primary",
  },
  {
    name: "Good",
    tagline: "Few visible wear. Full functionality. Honest value.",
    description:
      "Good condition products show few to moderate signs of previous use. You can expect to find noticeable scratches, scuffs, marks, or general cosmetic wear on the housing, frame, or screen. These cosmetic imperfections are visible but have no impact on the performance or functionality of the device. Every item is fully tested and confirmed to be in complete working order.",
    features: [
      "Moderate signs of previous use; cosmetic wear is visible",
      "May have noticeable scratches, scuffs, or marks on the body or screen",
      "Cosmetic imperfections do not affect device performance",
      "Fully tested and in full working order",
      "Great for buyers who prioritise performance over cosmetic perfection",
    ],
    tone: "bg-primary/60",
  },
  {
    name: "Fair",
    tagline: "Heavy cosmetic wear. Fully functional. Budget-friendly.",
    description:
      "Fair condition products have been used extensively and show significant cosmetic wear. These devices may have heavier scratches, scuffs, dents, discolouration, or other visible cosmetic imperfections. Despite their appearance, all Fair condition items are fully tested and verified to be in working order. If appearance is not a priority and performance is what matters, these represent outstanding value for money.",
    features: [
      "Significant cosmetic wear, below average appearance",
      "May include heavy scratches, scuffs, dents, or discolouration",
      "Cosmetic condition does not affect core device functionality",
      "Fully tested and verified to be in working order",
      "Ideal for buyers seeking maximum value with no concern for cosmetics",
    ],
    tone: "bg-warning",
  },
  {
    name: "Stallone",
    tagline: "Battle-worn. Tough as nails. Still gets the job done.",
    description:
      "These devices carry substantial cosmetic wear, including heavy scratches, scuffs, dents, discolouration, and other significant visible imperfections. In some cases, there may be minor functional limitations that do not prevent the device from performing its primary functions. Stallone-grade devices are for buyers who want a working device at the absolute lowest price and don't care what it looks like. Fully tested and verified to be operational unless otherwise stated in the product listing.",
    features: [
      "Substantial cosmetic wear, significantly below Fair grade",
      "May have heavy scratches, scuffs, dents, and discolouration",
      "Minor functional limitations possible; will not prevent primary use",
      "Fully tested and verified as operational (unless stated otherwise)",
      "For buyers who want maximum functionality at the most economical price",
    ],
    tone: "bg-warning/60",
  },
];

export const importantNotice = [
  "All products sold by Techno Vision are professionally tested and verified to be fully functional before dispatch, regardless of cosmetic grade. Our grading system describes cosmetic appearance only, unless a specific functional limitation is clearly disclosed in the individual product listing.",
  "If you have any questions about the condition of a specific product before purchasing, please contact us via WhatsApp, phone, or email. We're happy to provide additional information or details.",
];