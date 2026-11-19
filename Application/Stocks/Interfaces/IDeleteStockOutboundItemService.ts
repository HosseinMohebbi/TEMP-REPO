import type { DeleteStockOutboundItemServiceInputDTO } from "../DTOs/Input/DeleteStockOutboundItemServiceInputDTO";
import type { DeleteStockOutboundItemServiceOutputDTO } from "../DTOs/Output/DeleteStockOutboundItemServiceOutputDTO";

export interface IDeleteStockOutboundItemService {
  Delete: (
    input: DeleteStockOutboundItemServiceInputDTO,
  ) => Promise<DeleteStockOutboundItemServiceOutputDTO>;
}
