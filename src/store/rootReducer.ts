import { combineReducers, AnyAction, Reducer } from "redux";
import cart, { CartState } from "./slices/cart/cartSlice";
import products, { ProductsState } from "./slices/products/productsSlice";

export interface RootState {
  cart: CartState;
  products: ProductsState;
}

export interface AsyncReducers {
  [key: string]: Reducer<any, AnyAction>;
}

const staticReducers = {
  cart,
  products,
};

const rootReducer = (
  asyncReducers: AsyncReducers = {}
): Reducer<RootState, AnyAction> => {
  return combineReducers({
    ...staticReducers,
    ...asyncReducers,
  });
};

export default rootReducer;
