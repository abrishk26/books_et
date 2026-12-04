/** price_cents (1 birr = 100 cents) -> "450 ETB" or "450.50 ETB" */
export function formatPrice(cents: number): string {
  const birr = cents / 100;
  return `${birr.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })} ETB`;
}
