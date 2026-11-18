export type GetAllOrdersForOutboundingItemOutputDTO = {
  Id: number;
  Name: string;
  Provider: string;
  Count: number;
  StockOutboundCount: number;
  RemainingCount: number;
  Status: boolean;
};

export type GetAllOrdersForOutboundingOutputDTO = {
  StockOutboundId: number | null;
  Items: GetAllOrdersForOutboundingItemOutputDTO[];
};
