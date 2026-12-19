export type GetProductOrderPanelServiceInputDTO = {
  ProductId: number;
  ProviderId?: string | string[] | number | null;
  ColorId?: string | string[] | number | null;
  SizeUnitId?: string | string[] | number | null;
  Count?: string | string[] | number | null;
};
