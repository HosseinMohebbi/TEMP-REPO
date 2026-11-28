interface OutboundItem {
  Id: number;
  ProductName: string;
  PRoductCode: string;
  Count: number;
  ColorName: string;
  SizeName: string;
  Detail: string;
  StockName: string;
  Position: string;
}
export interface GetOutboundReceiptOutputDTO {
  CreatedDate: Date;
  OrdererId: number;
  OrdererName: string;
  OrderId: number;
  ApproverName: string;
  ProductsCount: number;
  TotalOrdersCount: number;
  OutboundId: number;
  Items: OutboundItem[];
}
