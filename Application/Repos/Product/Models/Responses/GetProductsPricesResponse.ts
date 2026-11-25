export interface GetProductsPricesResponseItem {
  id: number;
  ourPrice: number;
  realPrice: number;
}

export interface GetProductsPricesResponse {
  items: GetProductsPricesResponseItem[];
}
