import { ChangeEvent, FC } from "react";
import { CartLine } from "@/types/cart";
import { formatCurrency } from "@/shared/utils/pricing";

export interface CartItemRowProps {
  line: CartLine;
  onRemove: (productId: string) => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
}

const CartItemRow: FC<CartItemRowProps> = ({
  line,
  onRemove,
  onUpdateQuantity,
}) => {
  const handleQuantityChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = Number(event.target.value);
    if (Number.isNaN(value) || value < 0) {
      return;
    }
    onUpdateQuantity(line.productId, value);
  };

  return (
    <div className="grid gap-4 border border-neutral-200 bg-white p-3 shadow-sm sm:grid-cols-[auto,1fr]">
      <img
        src={line.coverImage}
        alt={`Cover for ${line.title}`}
        className="h-24 w-20 rounded-md object-cover sm:h-28 sm:w-24"
        loading="lazy"
        decoding="async"
      />

      <div className="flex flex-col gap-3">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h3 className="text-base font-semibold text-neutral-900">
              {line.title}
            </h3>
            <p className="text-sm text-neutral-500">by {line.author}</p>
          </div>
          <button
            type="button"
            className="self-start border border-neutral-200 px-2 py-1 text-xs uppercase tracking-[0.2em] text-neutral-500 transition hover:border-neutral-400"
            onClick={() => onRemove(line.productId)}
          >
            Remove
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-500 sm:text-sm">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-semibold text-neutral-900">
              {formatCurrency(line.unitPriceAfterDiscount)}
            </span>
            <span className="text-xs text-neutral-400 line-through">
              {formatCurrency(line.unitPrice)}
            </span>
          </div>
          <span className="uppercase tracking-wide">Qty</span>
          <input
            type="number"
            min={1}
            value={line.quantity}
            onChange={handleQuantityChange}
            className="w-16 border border-neutral-300 px-2 py-1 text-sm text-neutral-900 outline-none transition focus:border-neutral-500"
          />
          <span>
            Line total:{" "}
            <strong className="text-neutral-900">
              {formatCurrency(line.lineTotal)}
            </strong>
          </span>
          {line.lineSavings > 0 && (
            <span className="text-neutral-700">
              Saved {formatCurrency(line.lineSavings)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartItemRow;
