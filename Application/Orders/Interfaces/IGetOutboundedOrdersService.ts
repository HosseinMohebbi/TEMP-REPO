import type { GetOutboundedOrdersServiceInputDTO } from "../DTOs/Inputs/GetOutboundedOrdersServiceInputDTO";
import type { GetOutboundedOrdersServiceOutputDTO } from "../DTOs/Outputs/GetOutboundedOrdersServiceOutputDTO";

export interface IGetOutboundedOrdersService {
  GetOutbounded: (
    input?: GetOutboundedOrdersServiceInputDTO,
  ) => Promise<GetOutboundedOrdersServiceOutputDTO>;
}
