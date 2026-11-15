// Product condition grades. Values must match the backend `ProductCondition` enum.
// The backend value `Stallone` is displayed to users as "Stallone".
export const productConditionValues = [
  "New",
  "LikeNew",
  "VeryGood",
  "Good",
  "Fair",
  "Stallone",
] as const;

export type ProductConditionValue = (typeof productConditionValues)[number];

export interface ProductConditionOption {
  label: string;
  value: ProductConditionValue;
  description: string;
}

// Ordered best -> most worn so the dropdown reads naturally.
// Each description holds one point per line (split on "\n" when rendering).
export const productConditionOptions: ProductConditionOption[] = [
  {
    label: "New",
    value: "New",
    description: [
      "Unused and in pristine condition, equivalent to buying brand new.",
      "Manufacturer seal may have been removed for inspection or quality control purposes.",
      "No signs of previous use. May be supplied in original or quality replacement packaging.",
    ].join("\n"),
  },
  {
    label: "Like New",
    value: "LikeNew",
    description: [
      "Excellent cosmetic condition with little to no visible signs of use.",
      "Any handling marks are barely perceptible and difficult to notice.",
      "Fully tested and verified to be in perfect working order.",
    ].join("\n"),
  },
  {
    label: "Very Good",
    value: "VeryGood",
    description: [
      "Minimal signs of previous use with only light surface marks.",
      "Screen is generally clear and free from noticeable scratches when powered on.",
      "Fully tested and confirmed to be in excellent working condition.",
    ].join("\n"),
  },
  {
    label: "Good",
    value: "Good",
    description: [
      "Moderate signs of previous use; visible scratches, scuffs, or marks may be present.",
      "Cosmetic imperfections are noticeable but do not affect device performance or functionality.",
      "Fully tested and confirmed to be in full working order.",
    ].join("\n"),
  },
  {
    label: "Fair",
    value: "Fair",
    description: [
      "Significant cosmetic wear including heavier scratches, scuffs, dents, or discolouration.",
      "Cosmetic condition is below average; device remains fully functional.",
      "Fully tested and verified to be in working order.",
    ].join("\n"),
  },
  {
    label: "Stallone",
    value: "Stallone",
    description: [
      "Substantial cosmetic wear: heavy scratches, scuffs, dents, or discolouration visible.",
      "May have minor functional limitations that do not prevent primary use of the device.",
      "Fully tested and verified as operational. Best for buyers who prioritise value over appearance.",
    ].join("\n"),
  },
];

// value -> display label, for read-only views.
export const CONDITION_LABELS: Record<string, string> =
  productConditionOptions.reduce(
    (acc, { value, label }) => {
      acc[value] = label;
      return acc;
    },
    {} as Record<string, string>
  );

// value -> human-readable meaning, for tooltips/help text.
export const CONDITION_DESCRIPTIONS: Record<string, string> =
  productConditionOptions.reduce(
    (acc, { value, description }) => {
      acc[value] = description;
      return acc;
    },
    {} as Record<string, string>
  );