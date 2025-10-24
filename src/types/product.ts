export type ProductFormat = "EPUB" | "PDF" | "MOBI";

export interface Product {
  id: string;
  title: string;
  author: string;
  price: number;
  discount: number;
  genre: string;
  description: string;
  coverImage: string;
  format: ProductFormat;
  rating: number;
  pages: number;
  language: string;
  releaseDate: string;
}

export type ProductSortOption =
  | "featured"
  | "price-asc"
  | "price-desc"
  | "rating-desc"
  | "newest"
  | "discount-desc";

export interface ProductFilters {
  query: string;
  genre: string | "ALL";
  format: ProductFormat | "ALL";
  minRating: number | null;
  sort: ProductSortOption;
}
