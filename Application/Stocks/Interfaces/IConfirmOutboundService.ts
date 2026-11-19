import type { ConfirmOutboundServiceInputDTO } from "../DTOs/Input/ConfirmOutboundServiceInputDTO";
import type { ConfirmOutboundServiceOutputDTO } from "../DTOs/Output/ConfirmOutboundServiceOutputDTO";

export interface IConfirmOutboundService {
  Confirm: (
    input: ConfirmOutboundServiceInputDTO,
  ) => Promise<ConfirmOutboundServiceOutputDTO>;
}
