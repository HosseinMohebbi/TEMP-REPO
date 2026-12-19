import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";

export class DeleteNeedyPersonService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Delete = async (needyPersonId: number) => {
    if (!Number.isFinite(needyPersonId) || needyPersonId <= 0) {
      throw new Error("شناسه فرد نیازمند نامعتبر است.");
    }

    const response = await this.repo.NeedyPeople.Delete(needyPersonId);
    return { NeedyPersonId: response.needyPersonId };
  };
}
