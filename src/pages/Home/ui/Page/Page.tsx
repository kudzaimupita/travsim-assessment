import { FC, useMemo, useState } from "react";
import {
  ProductCard,
  ProductDetailModal,
  ProductFilters,
  ProductGrid,
} from "@/features/products";
import {
  addToCart,
  resetFilters,
  selectFilteredProducts,
  selectFormats,
  selectGenres,
  selectProductById,
  selectProductFilters,
  updateFilters,
} from "@/store";
import { useAppDispatch, useAppSelector } from "@/store/hook";
import type { ProductFilters as ProductFiltersState } from "@/types/product";

const HERO_IMAGE_SRC = "https://images.unsplash.com/photo-1602722053020-af31042989d5?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=3870";

const Home: FC = () => {
  const dispatch = useAppDispatch();
  const products = useAppSelector(selectFilteredProducts);
  const filters = useAppSelector(selectProductFilters);
  const genres = useAppSelector(selectGenres);
  const formats = useAppSelector(selectFormats);

  const [selectedProductId, setSelectedProductId] = useState<string | null>(
    null
  );

  const selectedProductSelector = useMemo(
    () => (selectedProductId ? selectProductById(selectedProductId) : null),
    [selectedProductId]
  );

  const selectedProduct = useAppSelector((state) => {
    if (!selectedProductSelector) {
      return null;
    }
    return selectedProductSelector(state) ?? null;
  });

  const handleFilterChange = (updates: Partial<ProductFiltersState>) => {
    dispatch(updateFilters(updates));
  };

  const handleReset = () => dispatch(resetFilters());

  const handleAddToCart = (productId: string) => {
    dispatch(addToCart({ productId }));
  };

  return (
    <div className="space-y-8">
      <section className="border border-neutral-200 bg-white">
        <div className="grid items-center gap-6 lg:grid-cols-[3fr,2fr]">
          <div className="space-y-5 p-8 md:p-10">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-neutral-500">
              <span aria-hidden="true">▢</span>
              <span>TravSim Editions</span>
            </div>
            <h1 className="text-3xl font-semibold leading-tight text-neutral-900 md:text-4xl">
              Build your personal library of digital adventures
            </h1>
            <p className="text-sm text-neutral-600 md:text-base">
              Explore 50 handpicked titles across programming, wellness, travel,
              and more. Instant downloads, lifetime access, and curated bundles
              built for curious minds.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                className="border border-neutral-900 bg-neutral-900 px-4 py-2 text-xs uppercase tracking-[0.25em] text-white transition hover:bg-neutral-800"
                onClick={() => {
                  handleFilterChange({ query: "", sort: "newest" });
                  document
                    .getElementById("catalog-start")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Browse catalog
              </button>
              <button
                type="button"
                className="border border-neutral-300 px-4 py-2 text-xs uppercase tracking-[0.25em] text-neutral-600 transition hover:border-neutral-500"
                onClick={() => handleFilterChange({ sort: "discount-desc" })}
              >
                View top deals
              </button>
            </div>
          </div>
          <div className="hidden h-full lg:block">
            <img
              src={HERO_IMAGE_SRC}
              alt="TravSim digital storefront preview"
              className="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>

      <section className="space-y-4" id="catalog-start">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-neutral-900 md:text-3xl">
              Digital catalog
            </h2>
            <p className="text-sm text-neutral-600">
              Filter by genre, format, or rating to find the perfect next read.
            </p>
          </div>
          <div className="text-sm text-neutral-500">
            Showing <span className="font-semibold text-neutral-900">{products.length}</span>{" "}
            {products.length === 1 ? "title" : "titles"}
          </div>
        </div>
        <ProductFilters
          filters={filters}
          genres={genres}
          formats={formats}
          onChange={handleFilterChange}
          onReset={handleReset}
        />
      </section>

      <section className="pb-10">
        <ProductGrid
          products={products}
          renderProduct={(product) => (
            <ProductCard
              product={product}
              onAddToCart={handleAddToCart}
              onViewDetails={(item) => setSelectedProductId(item.id)}
            />
          )}
        />
      </section>

      <ProductDetailModal
        product={selectedProduct}
        open={Boolean(selectedProductId && selectedProduct)}
        onClose={() => setSelectedProductId(null)}
        onAddToCart={handleAddToCart}
      />
    </div>
  );
};

export default Home;
