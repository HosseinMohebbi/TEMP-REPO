export interface GetOrderFullDetailResponseOrderItem {
  productName: string;
  providerName: string;
  count: string;
  unitName: string;
  colorName: string;
  sizeName: string;
}

export interface GetOrderFullDetailResponseRecipient {
  productName: string;
  deliveryDate: string;
  deliveryCount: string;
  sizeName: string;
  colorName: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  provinceName: string;
  cityName: string;
}

export interface GetOrderFullDetailResponseReceiver {
  firstName: string;
  lastName: string;
  phoneNumber: string;
  provinceName: string;
  cityName: string;
  postalCode: string;
  address: string;
}

export interface GetOrderFullDetailResponse {
  items: GetOrderFullDetailResponseOrderItem[];
  recipients: GetOrderFullDetailResponseRecipient[];
  receiver: GetOrderFullDetailResponseReceiver;
}
