import type { GetAllOrdersForOutboundingInputDTO } from "../DTOs/Inputs/GetAllOrdersForOutboundingInputDTO";
import type { GetAllOrdersForOutboundingOutputDTO } from "../DTOs/Outputs/GetAllOrdersForOutboundingOutputDTO";

export interface IGetAllOrdersForOutboundingService {
  GetAll: (
    input: GetAllOrdersForOutboundingInputDTO,
  ) => Promise<GetAllOrdersForOutboundingOutputDTO>;
}
