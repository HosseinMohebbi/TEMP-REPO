import { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { IGetCategoriesService } from "../Interfaces/IGetCategoriesService";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import { GetCategoriesServiceOutputDTO } from "../DTOs/Output/GetCategoriesServiceOutputDTO";

export class GetCategoriesService implements IGetCategoriesService {
    private readonly repo: IRepository;
    constructor() {
        this.repo = new Repository();
    }

    GetCategories = (): GetCategoriesServiceOutputDTO[] => {
        return this.repo.Attributes.GetCategories().map(response => ({
            Id: Number(response.id),
            Name: response.title,
            Description: response.description,
        }));
    };
}
