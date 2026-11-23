import type { GetProductsListForReceiptServiceOutputDTO } from "../DTOs/Output/GetProductsListForReceiptServiceOutputDTO";

export interface IGetProductsListForReceiptService {
  GetAll: () => Promise<GetProductsListForReceiptServiceOutputDTO>;
}
