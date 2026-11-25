export type GetAllOrdersForOutboundingItemOutputDTO = {
  Id: number;
  ProductId: number;
  Name: string;
  ProductCode: string | null;
  Provider: string;
  ColorId: number;
  ColorName: string;
  SizeUnitId: number;
  SizeName: string;
  Count: number;
  StockOutboundCount: number;
  RemainingCount: number;
  Status: boolean;
};

export type GetAllOrdersForOutboundingOutputDTO = {
  StockOutboundId: number | null;
  Items: GetAllOrdersForOutboundingItemOutputDTO[];
};
