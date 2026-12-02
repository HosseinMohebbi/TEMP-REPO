export interface UpdateProviderServiceInputDTO {
  Id: number;
  Name: string;
  ProviderType: number;
  IsActive: boolean;
  Description: string;
  PricingPolicy: number;
  Discount: number;
  MaxOrdersCount: number;
  IsPublic: boolean;
}
