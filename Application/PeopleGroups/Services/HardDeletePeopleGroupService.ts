import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";

export type HardDeletePeopleGroupServiceOutputDTO = {
  Success: boolean;
  Message: string;
};

export class HardDeletePeopleGroupService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  HardDelete = async (
    id: number,
  ): Promise<HardDeletePeopleGroupServiceOutputDTO> => {
    try {
      const response = await this.repo.PeopleGroup.HardDelete(id);

      if (response.status === false) {
        return {
          Success: false,
          Message: response.message?.trim() || "حذف کامل گروه ناموفق بود.",
        };
      }

      return {
        Success: true,
        Message: response.message?.trim() || "گروه با موفقیت حذف شد.",
      };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error
            ? error.message
            : "حذف کامل گروه ناموفق بود.",
      };
    }
  };
}
