export type GetProductOrderPanelProviderServiceOutputDTO = {
  Id: number;
  Name: string;
  InStock: number;
  MaxOrdersCount: number;
  AvailableBalance: number;
  ApplicantPrice: number;
  Selected: boolean;
  Href: string;
};

export type GetProductOrderPanelOptionServiceOutputDTO = {
  Id: number;
  Name: string;
  Count: number;
  Selected: boolean;
  Href: string;
};

export type GetProductOrderPanelServiceOutputDTO = {
  ProductId: number;
  Providers: GetProductOrderPanelProviderServiceOutputDTO[];
  ProvidersError: string | null;
  HasSelectedProvider: boolean;
  ColorsError: string | null;
  Colors: GetProductOrderPanelOptionServiceOutputDTO[];
  Sizes: GetProductOrderPanelOptionServiceOutputDTO[];
  SelectedProviderId: number;
  SelectedProviderName: string;
  SelectedColorId: number;
  SelectedColorName: string;
  SelectedSizeUnitId: number;
  SelectedSizeName: string;
  MaxAvailable: number | null;
  Quantity: number;
  InCart: boolean;
  CartItemId: number;
  CanChangeQuantity: boolean;
  CanAddToCart: boolean;
  IncreaseDisabled: boolean;
  DecreaseDisabled: boolean;
  IncreaseHref: string;
  DecreaseHref: string;
  ProductPrice: number;
  GroupWalletBalance: number;
  ApplicantPayable: number;
  ServiceGroupCost: number;
};
