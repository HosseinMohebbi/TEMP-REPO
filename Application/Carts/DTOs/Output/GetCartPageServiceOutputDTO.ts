export type GetCartPageItemServiceOutputDTO = {
  CartItemId: number;
  ProductId: number;
  ProviderId: number;
  ColorId: number;
  SizeUnitId: number;
  Count: number;
  UnitCount: number;
  NeedyPersonIds: number[];
  NeedyPeople: Array<{
    CartItemNeedyPersonId: number | null;
    NeedyPersonId: number;
    FirstName: string;
    LastName: string;
    NationalId: string;
    GenderName: string;
    PhoneNumber: string;
    ProvinceName: string;
    CityName: string;
  }>;
  ProductName: string;
  ImageFileId: number | null;
  ProviderName: string;
  ColorName: string;
  SizeName: string;
  BrandName: string;
  ModelName: string;
  MaterialName: string;
  UnitPrice: number;
  ServiceCost: number;
  FinalPrice: number;
  MaxAvailable: number | null;
  IncreaseDisabled: boolean;
};

export type GetCartPageServiceOutputDTO = {
  CartId: number;
  Items: GetCartPageItemServiceOutputDTO[];
};
