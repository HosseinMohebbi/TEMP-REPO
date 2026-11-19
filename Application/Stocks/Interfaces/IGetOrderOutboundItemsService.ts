import type { GetOrderOutboundItemsServiceInputDTO } from "../DTOs/Input/GetOrderOutboundItemsServiceInputDTO";
import type { GetOrderOutboundItemsServiceOutputDTO } from "../DTOs/Output/GetOrderOutboundItemsServiceOutputDTO";

export interface IGetOrderOutboundItemsService {
  GetByOrderId: (
    input: GetOrderOutboundItemsServiceInputDTO,
  ) => Promise<GetOrderOutboundItemsServiceOutputDTO>;
}
