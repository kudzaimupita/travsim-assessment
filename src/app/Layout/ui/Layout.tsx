import { FC, useState } from "react";
import { Outlet } from "react-router-dom";
import { LayoutFooter, LayoutHeader } from "@/widgets";
import { CartDrawer } from "@/features/cart";
import {
  clearCart,
  removeFromCart,
  selectCartCount,
  selectCartLines,
  selectCartSummary,
  updateQuantity,
} from "@/store";
import { useAppDispatch, useAppSelector } from "@/store/hook";

const Layout: FC = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const dispatch = useAppDispatch();

  const cartCount = useAppSelector(selectCartCount);
  const cartLines = useAppSelector(selectCartLines);
  const cartSummary = useAppSelector(selectCartSummary);

  return (
    <div className="flex min-h-screen flex-col bg-white text-neutral-900">
      <LayoutHeader
        cartCount={cartCount}
        onCartClick={() => setIsCartOpen(true)}
      />
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-6 lg:px-8">
        <Outlet />
      </main>
      <LayoutFooter />

      <CartDrawer
        open={isCartOpen}
        lines={cartLines}
        summary={cartSummary}
        onClose={() => setIsCartOpen(false)}
        onRemoveItem={(productId) => dispatch(removeFromCart(productId))}
        onUpdateQuantity={(productId, quantity) =>
          dispatch(updateQuantity({ productId, quantity }))
        }
        onClearCart={() => dispatch(clearCart())}
      />
    </div>
  );
};

export default Layout;
