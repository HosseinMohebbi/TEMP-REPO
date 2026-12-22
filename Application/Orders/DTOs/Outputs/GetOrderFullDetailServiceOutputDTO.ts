export interface GetOrderFullDetailItemServiceOutputDTO {
  ProductName: string;
  ProviderName: string;
  Count: string;
  UnitName: string;
  ColorName: string;
  SizeName: string;
}

export interface GetOrderFullDetailRecipientServiceOutputDTO {
  ProductName: string;
  DeliveryDate: string;
  DeliveryCount: string;
  SizeName: string;
  ColorName: string;
  FirstName: string;
  LastName: string;
  FullName: string;
  PhoneNumber: string;
  ProvinceName: string;
  CityName: string;
}

export interface GetOrderFullDetailReceiverServiceOutputDTO {
  FirstName: string;
  LastName: string;
  FullName: string;
  PhoneNumber: string;
  ProvinceName: string;
  CityName: string;
  PostalCode: string;
  Address: string;
}

export interface GetOrderFullDetailServiceOutputDTO {
  Items: GetOrderFullDetailItemServiceOutputDTO[];
  Recipients: GetOrderFullDetailRecipientServiceOutputDTO[];
  Receiver: GetOrderFullDetailReceiverServiceOutputDTO;
}
