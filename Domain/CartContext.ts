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

export type CartContextPayload = {
  providers: CartProviderEntry[];
  items: CreateOrderCartItem[];
};

export type CreateOrderPayload = {
  items: CreateOrderCartItem[];
};

export type CartLineKey = {
  productId: number;
  providerId: number;
  colorId: number;
  sizeUnitId: number;
};

export type AddToCartInput = {
  item: CreateOrderCartItem;
  provider: string;
  maxCount: number;
};

export type CartContextValue = {
  cart: CartContextPayload;
  addToCart: (input: AddToCartInput) => void;
  removeFromCart: (key: CartLineKey) => void;
  updateItemCount: (key: CartLineKey, count: number) => void;
  clearCart: () => void;
  getCreateOrderPayload: () => CreateOrderPayload | null;
  getContextPayload: () => CartContextPayload;
};
