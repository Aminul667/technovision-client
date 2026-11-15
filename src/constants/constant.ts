export const categoryConstant = [
  { value: "Featured", label: "Featured" },
  { value: "HotCategories", label: "Hot Categories" },
  { value: "TopCategories", label: "Top Categories" },
  { value: "Other", label: "Other" },
];

export const categoryValues = [
  "Featured",
  "HotCategories",
  "TopCategories",
  "Other",
] as const;

export const OFFER_TYPE_OPTIONS = [
  { label: "Percentage", value: "PERCENTAGE" },
  { label: "Fixed Amount", value: "FIXED_AMOUNT" },
];

export const PROMO_TYPE_OPTIONS = [
  { label: "Percentage", value: "PERCENT" },
  { label: "Fixed Amount", value: "FIXED" },
];