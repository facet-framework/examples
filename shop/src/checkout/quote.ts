import { randomUUID } from "node:crypto";
import { type Cart, totalCents } from "./cart.ts";

export interface CheckoutQuote {
  readonly id: string;
  readonly cart: Cart;
  readonly subtotalCents: number;
  readonly shippingCents: number;
  readonly totalCents: number;
}

// @facet: checkout/orders/shipping
// @facet-role: primary
export function quoteCheckout(cart: Cart, freeShippingEnabled: boolean): CheckoutQuote {
  const subtotalCents = totalCents(cart);
  const shippingCents = freeShippingEnabled && subtotalCents >= 5_000 ? 0 : 490;
  return { id: randomUUID(), cart, subtotalCents, shippingCents, totalCents: subtotalCents + shippingCents };
}
