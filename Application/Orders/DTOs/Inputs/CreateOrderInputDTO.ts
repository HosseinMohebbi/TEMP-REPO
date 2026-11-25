import type { CartContextPayload } from "@/Domain/CartContext";

export interface CreateOrderInputDTO {
  Cart: CartContextPayload;
}
