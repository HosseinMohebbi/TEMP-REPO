export interface GetOrderFullDetailResponseOrderItem {
  orderItemId: number;
  productName: string;
  productCode: string | null;
  providerName: string;
  count: number;
  unit: string | null;
  colorName: string;
  size: string;
  technicalDetails: string | null;
}

export interface GetOrderFullDetailResponseUserDetail {
  peopleGroupName: string;
  peopleGroupCode: string | null;
  userFirstName: string;
  userLastName: string;
  phoneNumber: string;
  cityName: string;
  provinceName: string;
  postalCode: string | null;
  address: string;
}

export interface GetOrderFullDetailResponse {
  items: GetOrderFullDetailResponseOrderItem[];
  userDetail: GetOrderFullDetailResponseUserDetail;
}
