import { ChangeEvent, FC, FormEvent, useMemo } from "react";
import { ProductFilters } from "@/types/product";

export interface ProductFiltersProps {
  filters: ProductFilters;
  genres: string[];
  formats: string[];
  onChange: (filters: Partial<ProductFilters>) => void;
  onReset: () => void;
}

const ratingOptions: { label: string; value: number | null }[] = [
  { label: "Any rating", value: null },
  { label: "4.0+ stars", value: 4 },
  { label: "4.5+ stars", value: 4.5 },
  { label: "4.7+ stars", value: 4.7 },
];

const sortOptions = [
  { label: "Featured", value: "featured" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Rating: High to Low", value: "rating-desc" },
  { label: "Newest arrivals", value: "newest" },
  { label: "Best discounts", value: "discount-desc" },
];

const ProductFilters: FC<ProductFiltersProps> = ({
  filters,
  genres,
  formats,
  onChange,
  onReset,
}) => {
  const normalizedGenres = useMemo(
    () => ["ALL", ...genres],
    [genres]
  );
  const normalizedFormats = useMemo(
    () => ["ALL", ...formats],
    [formats]
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange({ query: event.target.value });
  };

  const handleSelectChange = (
    event: ChangeEvent<HTMLSelectElement>,
    key: keyof ProductFilters
  ) => {
    const value = event.target.value;
    if (key === "genre") {
      onChange({ genre: value as ProductFilters["genre"] });
      return;
    }
    if (key === "format") {
      onChange({ format: value as ProductFilters["format"] });
      return;
    }
    if (key === "sort") {
      onChange({ sort: value as ProductFilters["sort"] });
      return;
    }
    if (key === "minRating") {
      onChange({ minRating: value === "null" ? null : Number(value) });
    }
  };

  return (
    <form
      className="grid gap-3 border border-neutral-200 bg-white p-3 text-sm md:grid-cols-2 lg:grid-cols-5"
      onSubmit={handleSubmit}
    >
      <div className="space-y-1">
        <span className="text-[11px] uppercase tracking-[0.2em] text-neutral-500">
          Search
        </span>
        <input
          type="search"
          className="w-full border border-neutral-300 px-3 py-2 text-sm text-neutral-900 outline-none transition focus:border-neutral-500"
          placeholder="Title or author"
          value={filters.query}
          onChange={handleInputChange}
        />
      </div>

      <div className="space-y-1">
        <span className="text-[11px] uppercase tracking-[0.2em] text-neutral-500">
          Genre
        </span>
        <select
          className="w-full border border-neutral-300 px-3 py-2 text-sm text-neutral-900 outline-none transition focus:border-neutral-500"
          value={filters.genre}
          onChange={(event) => handleSelectChange(event, "genre")}
        >
          {normalizedGenres.map((genre) => (
            <option key={genre} value={genre}>
              {genre === "ALL" ? "All genres" : genre}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-1">
        <span className="text-[11px] uppercase tracking-[0.2em] text-neutral-500">
          Format
        </span>
        <select
          className="w-full border border-neutral-300 px-3 py-2 text-sm text-neutral-900 outline-none transition focus:border-neutral-500"
          value={filters.format}
          onChange={(event) => handleSelectChange(event, "format")}
        >
          {normalizedFormats.map((format) => (
            <option key={format} value={format}>
              {format === "ALL" ? "All formats" : format}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-1">
        <span className="text-[11px] uppercase tracking-[0.2em] text-neutral-500">
          Sort
        </span>
        <select
          className="w-full border border-neutral-300 px-3 py-2 text-sm text-neutral-900 outline-none transition focus:border-neutral-500"
          value={filters.sort}
          onChange={(event) => handleSelectChange(event, "sort")}
        >
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-1">
        <span className="text-[11px] uppercase tracking-[0.2em] text-neutral-500">
          Rating
        </span>
        <select
          className="w-full border border-neutral-300 px-3 py-2 text-sm text-neutral-900 outline-none transition focus:border-neutral-500"
          value={filters.minRating ?? "null"}
          onChange={(event) => handleSelectChange(event, "minRating")}
        >
          {ratingOptions.map((option) => (
            <option
              key={option.label}
              value={option.value === null ? "null" : option.value}
            >
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="md:col-span-2 lg:col-span-5">
        <div className="flex justify-end">
          <button
            type="button"
            className="border border-neutral-300 px-3 py-2 text-xs uppercase tracking-[0.2em] text-neutral-600 transition hover:border-neutral-500"
            onClick={onReset}
          >
            Reset
          </button>
        </div>
      </div>
    </form>
  );
};

export default ProductFilters;
