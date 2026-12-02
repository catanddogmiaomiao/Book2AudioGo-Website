// Public list prices in USD; the payment provider calculates applicable taxes at checkout.
export const PRO_LICENSE_PLANS = [
  { id: "quarter", months: 3, price: "US$9.90" },
  { id: "half-year", months: 6, price: "US$14.99" },
  { id: "year", months: 12, price: "US$24.99" },
  { id: "perpetual", months: null, price: "US$39.99" },
] as const;

export const PRO_PRICE_USD = PRO_LICENSE_PLANS[3].price;
