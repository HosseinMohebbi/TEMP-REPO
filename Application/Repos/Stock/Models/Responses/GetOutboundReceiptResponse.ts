export interface GetOutboundReceiptProviderResponse {
  id: number;
  name: string;
}

export interface GetOutboundReceiptStockPositionResponse {
  id: number;
  name: string;
}

export interface GetOutboundReceiptStockResponse {
  id: number;
  name: string;
  position: GetOutboundReceiptStockPositionResponse;
}

export interface GetOutboundReceiptUserResponse {
  id: number;
  name: string;
  lastName: string;
}

export interface GetOutboundReceiptColorResponse {
  id: number;
  name: string;
}

export interface GetOutboundReceiptSizeResponse {
  id: number;
  name: string;
}

export interface GetOutboundReceiptSizeUnitResponse {
  id: number;
  name: string;
}

export interface GetOutboundReceiptItemResponse {
  id: number;
  productCode: string;
  count: number;
  sizeUnit: GetOutboundReceiptSizeUnitResponse;
  color: GetOutboundReceiptColorResponse;
  size: GetOutboundReceiptSizeResponse;
  detail: string;
  provider: GetOutboundReceiptProviderResponse;
  stock: GetOutboundReceiptStockResponse;
}

export interface GetOutboundReceiptResponse {
  createdAt: string;
  orderId: number;
  ordererUser: GetOutboundReceiptUserResponse;
  productCount: number;
  outboundId: number;
  approvedBy: GetOutboundReceiptUserResponse;
  items: GetOutboundReceiptItemResponse[];
}
