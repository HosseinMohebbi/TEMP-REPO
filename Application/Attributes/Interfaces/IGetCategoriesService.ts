import { GetCategoriesServiceOutputDTO } from "../DTOs/Output/GetCategoriesServiceOutputDTO";

export interface IGetCategoriesService {
  GetCategories: (
    isActive?: boolean,
  ) => Promise<GetCategoriesServiceOutputDTO[]>;
}
