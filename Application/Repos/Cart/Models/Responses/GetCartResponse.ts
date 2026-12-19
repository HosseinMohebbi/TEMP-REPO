export interface GetCartItemNeedyPersonResponse {
  cartItemNeedyPersonId: number | null;
  needyPersonId: number;
  firstName: string;
  lastName: string;
  nationalId: string;
  genderName: string;
  phoneNumber: string;
  provinceName: string;
  cityName: string;
}

export interface GetCartItemResponse {
  itemId: number;
  productId: number;
  providerId: number;
  colorId: number;
  sizeUnitId: number;
  count: number;
  needyPersonIds: number[];
  needyPeople: GetCartItemNeedyPersonResponse[];
}

export interface GetCartResponse {
  cartId: number;
  items: GetCartItemResponse[];
}
