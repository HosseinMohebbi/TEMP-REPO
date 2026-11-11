export interface CreateProviderServiceInputDTO {
  Name: string;
  ProviderType: number;
  IsActive: boolean;
  Description: string;
  PricingPolicy: number;
  MaxOrdersCount: number;
  Users: string[];
}
