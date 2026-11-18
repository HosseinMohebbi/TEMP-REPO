import type { AddProductToOutboundServiceInputDTO } from "../DTOs/Input/AddProductToOutboundServiceInputDTO";
import type { AddProductToOutboundServiceOutputDTO } from "../DTOs/Output/AddProductToOutboundServiceOutputDTO";

export interface IAddProductToOutboundService {
  Add: (
    input: AddProductToOutboundServiceInputDTO,
  ) => Promise<AddProductToOutboundServiceOutputDTO>;
}
