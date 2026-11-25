export interface GetProductsPricesItemServiceOutputDTO {
  Id: number;
  OurPrice: number;
  RealPrice: number;
}

export interface GetProductsPricesServiceOutputDTO {
  Items: GetProductsPricesItemServiceOutputDTO[];
}
