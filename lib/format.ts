export function formatPrice(
  price: number,
  currency: "TTD" | "USD",
  status: "sale" | "rent"
): string {
  const symbol = currency === "TTD" ? "TT$" : "US$";
  const formatted = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(price);
  return `${symbol}${formatted}${status === "rent" ? " / mo" : ""}`;
}
