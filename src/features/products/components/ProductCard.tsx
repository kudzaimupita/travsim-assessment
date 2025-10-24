import { FC, useEffect, useRef, useState } from "react";
import { Product } from "@/types/product";
import {
  calculateDiscountedPrice,
  formatCurrency,
  formatPercent,
} from "@/shared/utils/pricing";

export interface ProductCardProps {
  product: Product;
  onAddToCart: (productId: string) => void;
  onViewDetails: (product: Product) => void;
  className?: string;
}

const EyeIcon = () => (
  <svg
    aria-hidden="true"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const PlusIcon = () => (
  <svg
    aria-hidden="true"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <path d="M12 5v14M5 12h14" />
  </svg>
);

const CheckIcon = () => (
  <svg
    aria-hidden="true"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <path d="M5 12.5 10 17l9-10" />
  </svg>
);

const ProductCard: FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onViewDetails,
  className = "",
}) => {
  const finalPrice = calculateDiscountedPrice(product.price, product.discount);
  const hasDiscount = product.discount > 0;
  const [isAdded, setIsAdded] = useState(false);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimer.current) {
        clearTimeout(resetTimer.current);
      }
    };
  }, []);

  const handleAddClick = () => {
    onAddToCart(product.id);
    setIsAdded(true);
    if (resetTimer.current) {
      clearTimeout(resetTimer.current);
    }
    resetTimer.current = setTimeout(() => {
      setIsAdded(false);
      resetTimer.current = null;
    }, 900);
  };

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-none border border-neutral-200 bg-white shadow-[0_6px_24px_-18px_rgba(15,23,42,0.45)] transition hover:-translate-y-1 hover:shadow-[0_12px_32px_-16px_rgba(15,23,42,0.35)] ${className}`}
    >
      <div className="relative aspect-[3/4] overflow-hidden">
        <img
          src={product.coverImage}
          alt={`Cover for ${product.title}`}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
          decoding="async"
        />
        {hasDiscount && (
          <span className="absolute left-3 top-3 border border-neutral-900 bg-neutral-900 px-2 py-1 text-xs font-medium text-white">
            {formatPercent(product.discount)}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-5 p-5">
        <header className="space-y-2">
          <span className="text-[11px] uppercase tracking-[0.28em] text-neutral-500">
            {product.genre}
          </span>
          <h3 className="text-lg font-semibold text-neutral-900">
            {product.title}
          </h3>
          <p className="text-sm text-neutral-500">by {product.author}</p>
        </header>

        <div className="flex items-center justify-between text-xs text-neutral-500">
          <span>
            {new Date(product.releaseDate).getFullYear()} {"\u2022"} {product.pages} pages
          </span>
          <span aria-label="Average rating">
            {"\u2605"} {product.rating.toFixed(1)}
          </span>
        </div>

        <div className="flex items-end justify-between">
          <div className="space-y-1">
            <span className="text-xl font-semibold text-neutral-900">
              {formatCurrency(finalPrice)}
            </span>
            {hasDiscount && (
              <p className="text-xs text-neutral-400 line-through">
                {formatCurrency(product.price)}
              </p>
            )}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center border border-neutral-300 bg-white text-neutral-700 transition hover:border-neutral-500"
              aria-label="Quick view"
              onClick={() => onViewDetails(product)}
            >
              <EyeIcon />
            </button>
            <button
              type="button"
              className={`inline-flex h-10 w-10 items-center justify-center border transition ${
                isAdded
                  ? "border-neutral-400 bg-neutral-200 text-neutral-900"
                  : "border-neutral-900 bg-neutral-900 text-white hover:bg-neutral-800"
              }`}
              aria-label="Add to cart"
              onClick={handleAddClick}
            >
              {isAdded ? <CheckIcon /> : <PlusIcon />}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
