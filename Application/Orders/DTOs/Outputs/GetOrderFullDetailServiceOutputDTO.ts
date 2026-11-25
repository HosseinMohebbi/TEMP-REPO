interface GetOrderFullDetailItemServiceOutputDTO {
  OrderItemId: number;
  ProductName: string;
  ProductCode: string | null;
  ProviderName: string;
  Count: number;
  Unit: string | null;
  ColorName: string;
  Size: string;
  TechnicalDetails: string | null;
}

export interface GetOrderFullDetailUserDetailServiceOutputDTO {
  PeopleGroupName: string;
  PeopleGroupCode: string | null;
  UserFirstName: string;
  UserLastName: string;
  FullName: string;
  PhoneNumber: string;
  CityName: string;
  ProvinceName: string;
  PostalCode: string | null;
  Address: string;
}

export interface GetOrderFullDetailServiceOutputDTO {
  Items: GetOrderFullDetailItemServiceOutputDTO[];
  UserDetail: GetOrderFullDetailUserDetailServiceOutputDTO;
}
