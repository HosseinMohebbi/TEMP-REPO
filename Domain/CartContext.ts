/** Mirrors Application/Repos/Order/Models/Requests/CreateOrderRequest */

export type CreateOrderCartItem = {
  productId: number;
  providerId: number;
  count: number;
};

export type CreateOrderCartData = {
  peopleGroupId: number | null;
  items: CreateOrderCartItem[];
};

export type CreateOrderPayload = {
  peopleGroupId: number;
  items: CreateOrderCartItem[];
};

export type CartContextValue = {
  cart: CreateOrderCartData;
  setPeopleGroupId: (peopleGroupId: number | null) => void;
  addToCart: (item: CreateOrderCartItem) => void;
  removeFromCart: (productId: number, providerId: number) => void;
  updateItemCount: (
    productId: number,
    providerId: number,
    count: number,
  ) => void;
  clearCart: () => void;
  getCreateOrderPayload: () => CreateOrderPayload | null;
};
