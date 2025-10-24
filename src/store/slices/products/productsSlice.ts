import { createSelector, createSlice, PayloadAction } from "@reduxjs/toolkit";
import productsData from "@/data/products";
import {
  Product,
  ProductFilters,
  ProductFormat,
  ProductSortOption,
} from "@/types/product";
import { RootState } from "@/store/rootReducer";

export interface ProductsState {
  items: Product[];
  filters: ProductFilters;
}

const initialFilters: ProductFilters = {
  query: "",
  genre: "ALL",
  format: "ALL",
  minRating: null,
  sort: "featured",
};

const initialState: ProductsState = {
  items: productsData,
  filters: initialFilters,
};

export const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    updateFilters: (state, action: PayloadAction<Partial<ProductFilters>>) => {
      state.filters = {
        ...state.filters,
        ...action.payload,
      };
    },
    resetFilters: (state) => {
      state.filters = initialFilters;
    },
  },
});

export const { updateFilters, resetFilters } = productsSlice.actions;

export default productsSlice.reducer;

export const selectProductsState = (state: RootState): ProductsState =>
  state.products;

export const selectAllProducts = (state: RootState): Product[] =>
  state.products.items;

export const selectProductFilters = (state: RootState): ProductFilters =>
  state.products.filters;

export const selectProductById = (id: string) =>
  createSelector(selectAllProducts, (products) =>
    products.find((product) => product.id === id)
  );

export const selectGenres = createSelector(selectAllProducts, (products) => {
  const genres = new Set<string>();
  products.forEach((product) => genres.add(product.genre));
  return Array.from(genres).sort();
});

export const selectFormats = createSelector(selectAllProducts, (products) => {
  const formats = new Set<ProductFormat>();
  products.forEach((product) => formats.add(product.format));
  return Array.from(formats).sort();
});

const applySort = (items: Product[], sort: ProductSortOption): Product[] => {
  const sorted = [...items];
  switch (sort) {
    case "price-asc":
      return sorted.sort(
        (a, b) =>
          a.price * (1 - a.discount) - b.price * (1 - b.discount)
      );
    case "price-desc":
      return sorted.sort(
        (a, b) =>
          b.price * (1 - b.discount) - a.price * (1 - a.discount)
      );
    case "rating-desc":
      return sorted.sort((a, b) => b.rating - a.rating);
    case "newest":
      return sorted.sort(
        (a, b) =>
          new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime()
      );
    case "discount-desc":
      return sorted.sort((a, b) => b.discount - a.discount);
    default:
      return sorted;
  }
};

export const selectFilteredProducts = createSelector(
  [selectAllProducts, selectProductFilters],
  (products, filters) => {
    const { query, genre, format, minRating, sort } = filters;
    const normalizedQuery = query.trim().toLowerCase();

    const filtered = products.filter((product) => {
      const matchesQuery =
        normalizedQuery.length === 0 ||
        product.title.toLowerCase().includes(normalizedQuery) ||
        product.author.toLowerCase().includes(normalizedQuery);
      const matchesGenre =
        genre === "ALL" || product.genre.toLowerCase() === genre.toLowerCase();
      const matchesFormat = format === "ALL" || product.format === format;
      const matchesRating =
        minRating === null || product.rating >= Number(minRating);

      return matchesQuery && matchesGenre && matchesFormat && matchesRating;
    });

    return applySort(filtered, sort);
  }
);
