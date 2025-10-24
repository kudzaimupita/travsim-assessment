const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
});

export const formatCurrency = (value: number): string =>
  currencyFormatter.format(value);

export const formatPercent = (value: number): string =>
  `${Math.round(value * 100)}%`;

export const calculateDiscountedPrice = (price: number, discount: number): number =>
  Number((price * (1 - discount)).toFixed(2));
