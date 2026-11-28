import type { GetOutboundServiceInputDTO } from "../DTOs/Input/GetOuntboundReceiptSerivceInputDTO";
import type { GetOutboundReceiptOutputDTO } from "../DTOs/Output/GetOutboundServiceOutputDTO";

export interface IGetOutboundReceiptService {
  GetOutboundReceipt: (
    input: GetOutboundServiceInputDTO,
  ) => Promise<GetOutboundReceiptOutputDTO>;
}
