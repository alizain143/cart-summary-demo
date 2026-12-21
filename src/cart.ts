export interface CartItem {
  sku: string;
  priceCents: number;
  quantity: number;
}

export interface CartSummary {
  subtotalCents: number;
  discountCents: number;
  totalCents: number;
}

export function summarizeCart(
  items: CartItem[],
  discountPercent = 0,
): CartSummary {
  const subtotalCents = items.reduce(
    (sum, item) => sum + item.priceCents * item.quantity,
    0,
  );
  const discountCents = Math.round(subtotalCents * (discountPercent / 100));
  return {
    subtotalCents,
    discountCents,
    totalCents: subtotalCents - discountCents,
  };
}
