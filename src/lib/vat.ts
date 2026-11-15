// Prices are VAT-inclusive. Orders show "Includes VAT (20%) £x" under the
// subtotal, where x is simply 20% of the subtotal — a customer-facing note
// that VAT is already in the price. Nothing is deducted. Mirrors
// technovision-server order.constant.ts — keep the two in sync.
export const VAT_RATE = 0.2;
export const VAT_INCLUDED_LABEL = `Includes VAT (${VAT_RATE * 100}%)`;

/** VAT shown for an amount: amount × 20%, e.g. £5,000 → £1,000. */
export const vatIncludedIn = (amount: number) =>
  Math.round(Math.round(amount * 100) * VAT_RATE) / 100;

export const formatGBP = (amount: number) =>
  new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" }).format(
    amount,
  );
