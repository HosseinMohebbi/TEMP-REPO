import { GetCategoriesResponse } from "@/Infrastructure/Repositories/Models/AttributesRepository/Reponses/GetCategoriesResponse";

export interface IAttributesRepository {
    GetCategories: () => GetCategoriesResponse[];
}
