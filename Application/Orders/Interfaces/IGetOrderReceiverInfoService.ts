import type { GetOrderReceiverInfoInputDTO } from "../DTOs/Inputs/GetOrderReceiverInfoInputDTO";
import type { GetOrderReceiverInfoOutputDTO } from "../DTOs/Outputs/GetOrderReceiverInfoOutputDTO";

export interface IGetOrderReceiverInfoService {
  GetByOrderId: (
    input: GetOrderReceiverInfoInputDTO,
  ) => Promise<GetOrderReceiverInfoOutputDTO>;
}
