/**
 * Helpers for variant attributes stored as free-text strings in the backend
 * (ram, storage, screenSize). The backend filters with exact, case-sensitive
 * matches, so the frontend always writes ONE canonical form: "<amount> <unit>"
 * (e.g. "16 GB", "1 TB", "15.6 inch"). Parsing is lenient so older values like
 * "16gb" or `15.6"` are still recognised and can be normalised.
 */

export type TUnitDef = {
  /** Canonical unit written to the backend. */
  value: string;
  /** How many base units one of this unit is worth (for sorting). */
  factor: number;
  /** Lower-case spellings accepted when parsing older values. */
  aliases: string[];
};

export const CAPACITY_UNITS: readonly TUnitDef[] = [
  { value: "MB", factor: 1, aliases: ["mb"] },
  { value: "GB", factor: 1024, aliases: ["gb"] },
  { value: "TB", factor: 1024 * 1024, aliases: ["tb"] },
];

export const SCREEN_SIZE_UNITS: readonly TUnitDef[] = [
  {
    value: "inch",
    factor: 1,
    aliases: ["inch", "inches", "in", "-inch", '"', "″", "”", "''"],
  },
];

const AMOUNT_PATTERN = /^\s*(\d+(?:\.\d*)?)\s*(.*?)\s*$/;

export type TParsedUnitValue = { amount: string; unit: TUnitDef };

/** Splits "16 GB" / "16gb" / `15.6"` into amount + unit; null if it doesn't fit. */
export const parseUnitValue = (
  value: unknown,
  units: readonly TUnitDef[],
): TParsedUnitValue | null => {
  if (typeof value !== "string") return null;
  const match = value.match(AMOUNT_PATTERN);
  if (!match) return null;
  const suffix = match[2].toLowerCase();
  const unit = units.find((u) => u.aliases.includes(suffix));
  return unit ? { amount: match[1], unit } : null;
};

/** Builds the canonical string; empty amount → "" (field cleared). */
export const formatUnitValue = (amount: string, unit: TUnitDef) =>
  amount ? `${amount} ${unit.value}` : "";

/** Tidies "016" → "16" and "1." → "1". */
export const normalizeAmount = (amount: string) =>
  amount ? String(Number(amount)) : "";

/**
 * Rewrites any recognisable value in canonical form before it is sent to the
 * backend; anything unrecognised is returned untouched.
 */
export const normalizeUnitValue = <V>(
  value: V,
  units: readonly TUnitDef[],
): V | string => {
  const parsed = parseUnitValue(value, units);
  return parsed
    ? formatUnitValue(normalizeAmount(parsed.amount), parsed.unit)
    : value;
};

/**
 * Sorts by real size (8 GB < 16 GB < 512 GB < 1 TB) instead of alphabetically.
 * Unrecognised values keep their order and go last.
 */
export const sortByUnitValue = (
  values: string[],
  units: readonly TUnitDef[],
): string[] => {
  const size = (v: string) => {
    const parsed = parseUnitValue(v, units);
    return parsed ? Number(parsed.amount) * parsed.unit.factor : Infinity;
  };
  return values
    .map((v, i) => ({ v, i, s: size(v) }))
    .sort((a, b) => a.s - b.s || a.i - b.i)
    .map(({ v }) => v);
};
