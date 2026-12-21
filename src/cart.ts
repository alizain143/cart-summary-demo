export interface CartItem {
  sku: string;
  priceCents: number;
  quantity: number;
}

export interface CartSummary {
  subtotalCents: number;
  totalCents: number;
}

export function summarizeCart(items: CartItem[]): CartSummary {
  const subtotalCents = items.reduce(
    (sum, item) => sum + item.priceCents * item.quantity,
    0,
  );
  return { subtotalCents, totalCents: subtotalCents };
}
