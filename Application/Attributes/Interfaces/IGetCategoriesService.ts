import { GetCategoriesServiceOutputDTO } from "../DTOs/Output/GetCategoriesServiceOutputDTO";

export interface IGetCategoriesService {
  GetCategories: () => Promise<GetCategoriesServiceOutputDTO[]>;
}
