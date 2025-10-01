import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cart";
import { X } from "lucide-react";
import { useMemo, useState } from "react";

export const Cart = () => {
  const items = useCartStore((s) => s.items);
  const increase = useCartStore((s) => s.increase);
  const decrease = useCartStore((s) => s.decrease);
  const setQuantity = useCartStore((s) => s.setQuantity);
  const removeFromCart = useCartStore((s) => s.removeFromCart);
  const clearCart = useCartStore((s) => s.clearCart);

  // Local draft quantities to allow empty input while typing
  const [draftQty, setDraftQty] = useState<Record<string, string>>({});
  const keyOf = (id: string, size: string) => `${id}-${size}`;

  const totalItems = useMemo(
    () => items.reduce((sum, it) => sum + it.quantity, 0),
    [items]
  );
  const totalPrice = useMemo(
    () => items.reduce((sum, it) => sum + it.price * it.quantity, 0),
    [items]
  );

  if (items.length === 0) {
    return (
      <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="rounded-lg border bg-white p-8 text-center shadow-sm">
          <h1 className="text-2xl font-semibold">Your cart is empty</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Add some products to see them here.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border bg-white shadow-sm">
            <div className="border-b px-4 py-3 sm:px-6">
              <h2 className="text-lg font-semibold">Shopping Cart</h2>
            </div>
            <ul className="divide-y">
              {items.map((item) => {
                const k = keyOf(item.id, item.size);
                const value = draftQty[k] ?? String(item.quantity);
                return (
                  <li key={k} className="p-4 sm:p-6">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-start gap-4">
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-20 w-20 rounded-md border object-cover"
                          />
                        ) : null}
                        <div>
                          <p className="text-base font-medium">{item.name}</p>
                          <p className="text-sm text-muted-foreground">
                            Size: {item.size}
                          </p>
                          <p className="mt-1 text-sm font-semibold">
                            ${item.price}
                          </p>
                        </div>
                      </div>

                      <div className="flex w-full items-center justify-between gap-4 sm:w-auto sm:justify-end">
                        <div className="inline-flex items-center gap-2 px-2 py-1">
                          <Button
                            type="button"
                            variant="outline"
                            className="h-8 w-8 p-0"
                            onClick={() => {
                              setDraftQty((d) => {
                                const next = { ...d };
                                delete next[k];
                                return next;
                              });
                              decrease(item.id, item.size);
                            }}
                            aria-label="Decrease quantity"
                          >
                            -
                          </Button>
                          <input
                            type="text"
                            inputMode="numeric"
                            pattern="[0-9]*"
                            className="h-8 w-16 rounded-md border px-2 text-center text-sm"
                            value={value}
                            onChange={(e) => {
                              const raw = e.target.value;
                              // Allow empty while typing
                              if (raw === "") {
                                setDraftQty((d) => ({ ...d, [k]: raw }));
                                return;
                              }
                              // Accept only digits
                              if (!/^\d+$/.test(raw)) {
                                return;
                              }
                              // Update draft immediately
                              setDraftQty((d) => ({ ...d, [k]: raw }));
                              const nextNum = Number(raw);
                              // Apply to store for positive values; don't remove here
                              if (nextNum > 0) {
                                setQuantity(item.id, item.size, nextNum);
                              }
                            }}
                            onBlur={() => {
                              const raw = draftQty[k];
                              // If empty on blur, revert to current store qty
                              if (raw === "" || raw === undefined) {
                                setDraftQty((d) => {
                                  const next = { ...d };
                                  delete next[k];
                                  return next;
                                });
                                return;
                              }
                              const num = Number(raw);
                              if (!Number.isFinite(num)) {
                                setDraftQty((d) => {
                                  const next = { ...d };
                                  delete next[k];
                                  return next;
                                });
                                return;
                              }
                              if (num <= 0) {
                                // Commit removal if user explicitly set 0
                                removeFromCart(item.id, item.size);
                              }
                              // Clear draft to follow store value
                              setDraftQty((d) => {
                                const next = { ...d };
                                delete next[k];
                                return next;
                              });
                            }}
                            aria-label="Quantity"
                          />
                          <Button
                            type="button"
                            className="h-8 w-8 p-0"
                            onClick={() => {
                              setDraftQty((d) => {
                                const next = { ...d };
                                delete next[k];
                                return next;
                              });
                              increase(item.id, item.size);
                            }}
                            aria-label="Increase quantity"
                          >
                            +
                          </Button>
                        </div>

                        <span className="ml-2 min-w-[120px] text-right text-sm text-muted-foreground">
                          Subtotal: $
                          {Number(item.price * item.quantity).toFixed(2)}
                        </span>

                        <Button
                          type="button"
                          variant="outline"
                          className="h-8 w-8 p-0 border-destructive text-destructive hover:bg-destructive/10"
                          onClick={() => removeFromCart(item.id, item.size)}
                          aria-label="Remove item"
                          title="Remove"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="flex items-center justify-between border-t px-4 py-3 sm:px-6">
              <p className="text-sm text-muted-foreground">
                Total items:{" "}
                <span className="font-semibold text-foreground">
                  {totalItems}
                </span>
              </p>
              <Button
                type="button"
                variant="outline"
                onClick={clearCart}
                aria-label="Clear cart"
              >
                Clear cart
              </Button>
            </div>
          </div>
        </div>

        <aside className="lg:col-span-4">
          <div className="rounded-lg border bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold">Order Summary</h3>
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span>Subtotal</span>
                <span className="font-medium">${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between text-muted-foreground">
                <span>Shipping</span>
                <span>Calculated at checkout</span>
              </div>
              <div className="flex items-center justify-between text-muted-foreground">
                <span>Tax</span>
                <span>Calculated at checkout</span>
              </div>
              <div className="mt-4 flex items-center justify-between border-t pt-4 text-base">
                <span className="font-semibold">Total</span>
                <span className="font-semibold">${totalPrice.toFixed(2)}</span>
              </div>
            </div>
            <Button
              type="button"
              className="mt-6 w-full bg-red-500 text-white hover:bg-red-600"
            >
              Checkout
            </Button>
          </div>
        </aside>
      </div>
    </section>
  );
};
