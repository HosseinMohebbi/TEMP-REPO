import type { ApproveOutboundServiceInputDTO } from "../DTOs/Input/ApproveOutboundServiceInputDTO";
import type { ApproveOutboundServiceOutputDTO } from "../DTOs/Output/ApproveOutboundServiceOutputDTO";

export interface IApproveOutboundService {
  Approve: (
    input: ApproveOutboundServiceInputDTO,
  ) => Promise<ApproveOutboundServiceOutputDTO>;
}
