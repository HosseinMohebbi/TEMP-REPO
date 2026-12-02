export interface UpdateProviderServiceInputDTO {
  Id: number;
  Name: string;
  ProviderType: number;
  IsActive: boolean;
  Description: string;
  PricingPolicy: number;
  Discount?: number | null;
  MaxOrdersCount: number;
  IsPublic: boolean;
  Users: string[];
}
