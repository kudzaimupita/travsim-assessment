import { FC, ReactNode } from "react";
import { Product } from "@/types/product";

export interface ProductGridProps {
  products: Product[];
  renderProduct: (product: Product) => ReactNode;
  emptyState?: ReactNode;
  className?: string;
}

const ProductGrid: FC<ProductGridProps> = ({
  products,
  renderProduct,
  emptyState = <p className="text-center text-neutral-500">No products found.</p>,
  className = "",
}) => {
  if (products.length === 0) {
    return <div className="py-16">{emptyState}</div>;
  }

  return (
    <div
      className={`grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 ${className}`}
    >
      {products.map((product) => (
        <div key={product.id} className="h-full">
          {renderProduct(product)}
        </div>
      ))}
    </div>
  );
};

export default ProductGrid;
