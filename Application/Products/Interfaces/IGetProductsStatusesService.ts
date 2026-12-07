import type { GetProductsStatusesServiceOutputDTO } from "../DTOs/Output/GetProductsStatusesServiceOutputDTO";

export interface IGetProductsStatusesService {
  GetStatuses: () => Promise<GetProductsStatusesServiceOutputDTO>;
}
