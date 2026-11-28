/** Cart Context API payload */

export type CartProviderEntry = {
  provider: string;
  maxCount: number;
};

export type CreateOrderCartItem = {
  productId: number;
  providerId: number;
  count: number;
  colorId: number;
  sizeUnitId: number;
};

export type AddToCartPayload = {
  items: CreateOrderCartItem[];
};

export type CartContextPayload = {
  providers: CartProviderEntry[];
  items: CreateOrderCartItem[];
};

export type CartContextValue = {
  cart: CartContextPayload;
  addToCart: (payload: AddToCartPayload) => void;
  removeFromCart: (item: CreateOrderCartItem) => void;
  increaseItemCount: (item: CreateOrderCartItem, count: number) => void;
  decreaseItemCount: (item: CreateOrderCartItem, count: number) => void;
  clearCart: () => void;
  getCart: () => CartContextPayload;
};

//test