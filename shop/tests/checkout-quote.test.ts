import assert from "node:assert/strict";
import { test } from "node:test";
import { addItem, emptyCart } from "../src/checkout/cart.ts";
import { placeOrder } from "../src/checkout/checkout.ts";
import { quoteCheckout } from "../src/checkout/quote.ts";

test("the order keeps the confirmed price after the shipping setting changes", () => {
  const cart = addItem(emptyCart(), { sku: "LAMP", unitPriceCents: 5000, quantity: 1 });
  const customer = {
    id: "c1",
    billingAddress: { name: "Ada", street: "Old Street 1", postalCode: "10115", city: "Berlin", country: "DE" },
  };

  const confirmedQuote = quoteCheckout(cart, true);
  assert.equal(confirmedQuote.shippingCents, 0);
  assert.equal(quoteCheckout(cart, false).shippingCents, 490);

  const order = placeOrder(confirmedQuote, customer);
  assert.equal(order.totalCents, 5000);
});
