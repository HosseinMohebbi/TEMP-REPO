/** Mirrors Application/Repos/Order/Models/Requests/CreateOrderRequest */

export type CreateOrderCartItem = {
  productId: number;
  providerId: number;
  count: number;
  colorId: number;
  sizeUnitId: number;
};

/** Cart line keeps CreateOrder fields plus UI display data */
export type CartLineItem = CreateOrderCartItem & {
  name: string;
  providerName: string;
  imageFileId: number | null;
  unitCount: number;
  size: string;
  color: string;
  brand: string;
  model: string;
  material: string;
  singlePrice: number;
  walletAvailable: number;
  userBill: number;
  serviceGroupCost: number;
};

export type CreateOrderCartData = {
  peopleGroupId: number | null;
  items: CartLineItem[];
};

export type CreateOrderPayload = {
  peopleGroupId: number;
  items: CreateOrderCartItem[];
};

export type CartLineKey = {
  productId: number;
  providerId: number;
  colorId: number;
  sizeUnitId: number;
};

export type CartContextValue = {
  cart: CreateOrderCartData;
  setPeopleGroupId: (peopleGroupId: number | null) => void;
  addToCart: (item: CartLineItem) => void;
  removeFromCart: (key: CartLineKey) => void;
  updateItemCount: (key: CartLineKey, count: number) => void;
  clearCart: () => void;
  getCreateOrderPayload: () => CreateOrderPayload | null;
};
