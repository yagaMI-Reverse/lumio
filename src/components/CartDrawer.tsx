import { AnimatePresence, motion } from "framer-motion";
import { X, Plus, Minus, ShoppingBag, Lock } from "lucide-react";
import type { CartItem } from "./data";

type Props = {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
};

const money = (n: number) => `$${n.toLocaleString("en-US")}`;

export default function CartDrawer({ open, items, onClose, onQty, onRemove }: Props) {
  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.qty, 0);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-50 bg-ink/30 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.aside
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-[420px] flex-col bg-paper shadow-lift"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-5">
              <h2 className="flex items-center gap-2 font-serif text-xl">
                <ShoppingBag className="h-5 w-5 text-forest" strokeWidth={1.6} />
                Your bag
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close cart"
                className="grid h-9 w-9 place-items-center rounded-full text-ink transition-colors hover:bg-sand"
              >
                <X className="h-5 w-5" strokeWidth={1.6} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <p className="mt-16 text-center text-sm text-mute">Your bag is empty.</p>
              ) : (
                <ul className="flex flex-col gap-5">
                  {items.map(({ product, qty }) => (
                    <li key={product.id} className="flex gap-4">
                      <img
                        src={product.image}
                        alt={product.alt}
                        loading="lazy"
                        className="h-20 w-20 flex-none rounded-xl2 object-cover"
                      />
                      <div className="flex flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-sm font-medium leading-tight">{product.name}</p>
                            <p className="mt-0.5 text-xs text-mute">{product.category}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemove(product.id)}
                            aria-label={`Remove ${product.name}`}
                            className="text-xs text-mute underline-offset-2 transition-colors hover:text-ink hover:underline"
                          >
                            Remove
                          </button>
                        </div>
                        <div className="mt-auto flex items-center justify-between">
                          <div className="inline-flex items-center rounded-full border border-line">
                            <button
                              type="button"
                              onClick={() => onQty(product.id, -1)}
                              aria-label={`Decrease quantity of ${product.name}`}
                              className="grid h-8 w-8 place-items-center rounded-full transition-colors hover:bg-sand"
                            >
                              <Minus className="h-3.5 w-3.5" strokeWidth={1.8} />
                            </button>
                            <span className="w-6 text-center text-sm tabular-nums">{qty}</span>
                            <button
                              type="button"
                              onClick={() => onQty(product.id, 1)}
                              aria-label={`Increase quantity of ${product.name}`}
                              className="grid h-8 w-8 place-items-center rounded-full transition-colors hover:bg-sand"
                            >
                              <Plus className="h-3.5 w-3.5" strokeWidth={1.8} />
                            </button>
                          </div>
                          <span className="text-sm font-medium tabular-nums">
                            {money(product.price * qty)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="border-t border-line px-6 py-5">
              <div className="flex items-center justify-between">
                <span className="text-sm text-mute">Subtotal</span>
                <span className="font-serif text-xl tabular-nums">{money(subtotal)}</span>
              </div>
              <p className="mt-1 text-xs text-mute">Shipping & taxes calculated at checkout.</p>
              <button type="button" className="btn-primary mt-4 w-full" disabled={items.length === 0}>
                <Lock className="h-4 w-4" strokeWidth={1.8} />
                Secure checkout
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
