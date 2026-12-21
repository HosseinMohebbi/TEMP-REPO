import type { GetApprovedOrdersInputDTO } from "../DTOs/Inputs/GetApprovedOrdersInputDTO";
import type { GetApprovedOrdersOutputDTO } from "../DTOs/Outputs/GetApprovedOrdersOutputDTO";

export interface IGetApprovedOrdersService {
  GetApproved: (
    input?: GetApprovedOrdersInputDTO,
  ) => Promise<GetApprovedOrdersOutputDTO>;
}
