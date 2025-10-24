import { FC } from "react";
import { CartLine } from "@/types/cart";
import { formatCurrency } from "@/shared/utils/pricing";
import CartItemRow from "./CartItemRow";

export interface CartSummary {
  subtotal: number;
  total: number;
  totalSavings: number;
  totalItems: number;
}

export interface CartDrawerProps {
  open: boolean;
  lines: CartLine[];
  summary: CartSummary;
  onClose: () => void;
  onRemoveItem: (productId: string) => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onClearCart: () => void;
}

const CartDrawer: FC<CartDrawerProps> = ({
  open,
  lines,
  summary,
  onClose,
  onRemoveItem,
  onUpdateQuantity,
  onClearCart,
}) => {
  return (
    <div
      className={`fixed inset-0 z-60 transition ${open ? "pointer-events-auto" : "pointer-events-none"}`}
      aria-hidden={!open}
    >
      <div
        className={`absolute inset-0 bg-black/30 backdrop-blur-sm transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
        onClick={onClose}
      />

      <aside
        className={`absolute right-0 top-0 flex h-full w-full max-w-md transform flex-col border-l border-neutral-200 bg-white shadow-[0_10px_40px_-20px_rgba(15,23,42,0.35)] transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
      >
        <header className="flex items-center justify-between border-b border-neutral-200 px-5 py-4">
          <div>
            <h2 className="text-lg font-semibold text-neutral-900">
              Shopping cart
            </h2>
            <p className="text-sm text-neutral-500">
              {summary.totalItems} item{summary.totalItems === 1 ? "" : "s"} in cart
            </p>
          </div>
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center border border-neutral-200 text-lg leading-none text-neutral-600 transition hover:border-neutral-400 hover:text-neutral-900"
            onClick={onClose}
            aria-label="Close cart"
          >
            ×
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {lines.length === 0 ? (
            <p className="border border-dashed border-neutral-200 p-6 text-center text-neutral-500">
              Your cart is empty. Discover new reads from TravSim.
            </p>
          ) : (
            <div className="space-y-4">
              {lines.map((line) => (
                <CartItemRow
                  key={line.productId}
                  line={line}
                  onRemove={onRemoveItem}
                  onUpdateQuantity={onUpdateQuantity}
                />
              ))}
            </div>
          )}
        </div>

        <footer className="border-t border-neutral-200 px-5 py-5">
          <div className="space-y-3 text-sm text-neutral-500">
            <div className="flex items-center justify-between">
              <span>Subtotal</span>
              <span className="font-medium text-neutral-900">
                {formatCurrency(summary.subtotal)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>Savings</span>
              <span className="text-success">
                - {formatCurrency(summary.totalSavings)}
              </span>
            </div>
            <div className="flex items-center justify-between text-base font-semibold text-neutral-900">
              <span>Total</span>
              <span className="text-neutral-900">
                {formatCurrency(summary.total)}
              </span>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-3">
            <button
              type="button"
              className="w-full border border-neutral-900 bg-neutral-900 px-4 py-3 text-xs uppercase tracking-[0.25em] text-white transition hover:bg-neutral-800"
              disabled={lines.length === 0}
            >
              Proceed to checkout
            </button>
            <button
              type="button"
              className="w-full border border-neutral-300 px-4 py-3 text-xs uppercase tracking-[0.25em] text-neutral-600 transition hover:border-neutral-500"
              onClick={onClearCart}
              disabled={lines.length === 0}
            >
              Clear cart
            </button>
          </div>
        </footer>
      </aside>
    </div>
  );
};

export default CartDrawer;
