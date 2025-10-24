import { FC } from "react";
import { Product } from "@/types/product";
import {
  calculateDiscountedPrice,
  formatCurrency,
  formatPercent,
} from "@/shared/utils/pricing";

export interface ProductDetailModalProps {
  product: Product | null;
  open: boolean;
  onClose: () => void;
  onAddToCart: (productId: string) => void;
}

const ProductDetailModal: FC<ProductDetailModalProps> = ({
  product,
  open,
  onClose,
  onAddToCart,
}) => {
  if (!product || !open) {
    return null;
  }

  const finalPrice = calculateDiscountedPrice(product.price, product.discount);
  const hasDiscount = product.discount > 0;

  return (
    <div
      className="fixed inset-0 z-70 flex items-center justify-center bg-black/40 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`product-${product.id}-title`}
    >
      <div className="mx-4 flex max-h-[90vh] w-full max-w-4xl overflow-hidden border border-neutral-200 bg-white shadow-[0_10px_40px_-20px_rgba(15,23,42,0.35)]">
        <div className="hidden w-5/12 border-r border-neutral-200 bg-neutral-100 lg:block">
          <img
            src={product.coverImage}
            alt={`Cover for ${product.title}`}
            className="h-full w-full object-cover"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="relative flex-1 overflow-y-auto p-6 md:p-8">
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center border border-neutral-200 bg-white text-lg leading-none text-neutral-600 transition hover:border-neutral-500 hover:text-neutral-900"
            aria-label="Close product details"
          >
            ×
          </button>

          <div className="space-y-6 pr-2">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
                {product.genre} / {product.format}
              </p>
              <h2
                id={`product-${product.id}-title`}
                className="text-2xl font-semibold text-neutral-900"
              >
                {product.title}
              </h2>
              <p className="text-sm text-neutral-500">by {product.author}</p>
            </div>

            <p className="text-sm leading-relaxed text-neutral-600">
              {product.description}
            </p>

            <div className="grid gap-4 text-xs text-neutral-500 sm:grid-cols-2 md:text-sm">
              <div className="space-y-2">
                <p>
                  <span className="font-medium text-neutral-700">Rating:</span>{" "}
                  {product.rating.toFixed(1)}
                </p>
                <p>
                  <span className="font-medium text-neutral-700">Pages:</span>{" "}
                  {product.pages}
                </p>
                <p>
                  <span className="font-medium text-neutral-700">
                    Released:
                  </span>{" "}
                  {new Date(product.releaseDate).toLocaleDateString()}
                </p>
              </div>
              <div className="space-y-2">
                <p>
                  <span className="font-medium text-neutral-700">
                    Language:
                  </span>{" "}
                  {product.language}
                </p>
                {hasDiscount && (
                  <p className="text-neutral-700">
                    Save {formatPercent(product.discount)} per copy
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-3 border border-neutral-200 bg-neutral-100/70 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-x-3">
                <span className="text-xl font-semibold text-neutral-900">
                  {formatCurrency(finalPrice)}
                </span>
                {hasDiscount && (
                  <span className="text-sm text-neutral-400 line-through">
                    {formatCurrency(product.price)}
                  </span>
                )}
              </div>
              <button
                type="button"
                className="inline-flex items-center gap-2 border border-neutral-900 bg-neutral-900 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white transition hover:bg-neutral-800"
                onClick={() => {
                  onAddToCart(product.id);
                  onClose();
                }}
              >
                <span aria-hidden="true">+</span>
                <span>Add to cart</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailModal;
