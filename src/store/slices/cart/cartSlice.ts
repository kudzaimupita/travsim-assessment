import { createSelector, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "@/store/rootReducer";
import { CartItem, CartLine } from "@/types/cart";
import { selectAllProducts } from "@/store/slices/products";

export interface CartState {
  items: Record<string, CartItem>;
}

const initialState: CartState = {
  items: {},
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (
      state,
      action: PayloadAction<{ productId: string; quantity?: number }>
    ) => {
      const { productId, quantity = 1 } = action.payload;
      const current = state.items[productId]?.quantity ?? 0;
      state.items[productId] = { productId, quantity: current + quantity };
    },
    removeFromCart: (state, action: PayloadAction<string>) => {
      delete state.items[action.payload];
    },
    updateQuantity: (
      state,
      action: PayloadAction<{ productId: string; quantity: number }>
    ) => {
      const { productId, quantity } = action.payload;
      if (quantity <= 0) {
        delete state.items[productId];
        return;
      }
      state.items[productId] = { productId, quantity };
    },
    clearCart: (state) => {
      state.items = {};
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } =
  cartSlice.actions;

export default cartSlice.reducer;

export const selectCartState = (state: RootState): CartState => state.cart;

const selectCartItemsRecord = (state: RootState) => state.cart.items;

export const selectCartItems = createSelector(
  [selectCartItemsRecord],
  (itemsRecord) => Object.values(itemsRecord)
);

export const selectCartCount = createSelector(selectCartItems, (items) =>
  items.reduce((total, item) => total + item.quantity, 0)
);

export const selectCartLines = createSelector(
  [selectCartItems, selectAllProducts],
  (items, products): CartLine[] => {
    const productMap = new Map(products.map((product) => [product.id, product]));

    return items
      .map((item) => {
        const product = productMap.get(item.productId);
        if (!product) {
          return null;
        }

        const unitPriceAfterDiscount = product.price * (1 - product.discount);
        const lineTotal = unitPriceAfterDiscount * item.quantity;
        const unitSavings = product.price - unitPriceAfterDiscount;

        return {
          ...item,
          title: product.title,
          author: product.author,
          coverImage: product.coverImage,
          unitPrice: product.price,
          unitPriceAfterDiscount,
          lineTotal,
          savings: unitSavings,
          lineSavings: unitSavings * item.quantity,
        };
      })
      .filter((line): line is CartLine => line !== null);
  }
);

export const selectCartSummary = createSelector(selectCartLines, (lines) => {
  return lines.reduce(
    (acc, line) => {
      acc.subtotal += line.unitPrice * line.quantity;
      acc.total += line.lineTotal;
      acc.totalSavings += line.lineSavings;
      acc.totalItems += line.quantity;
      return acc;
    },
    { subtotal: 0, total: 0, totalSavings: 0, totalItems: 0 }
  );
});
