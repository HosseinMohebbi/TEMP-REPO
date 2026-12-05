import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import { ActiveUserService } from "./ActiveUserService";
import { DeActivateUserService } from "./DeActivateUserService";
import type { IChangeUserStatusService } from "../Interfaces/IChangeUserStatusService";

export class ChangeUserStatusService implements IChangeUserStatusService {
  private readonly activeService: ActiveUserService;
  private readonly deActivateService: DeActivateUserService;

  constructor(http: IHttpMethod) {
    this.activeService = new ActiveUserService(http);
    this.deActivateService = new DeActivateUserService(http);
  }

  Activate = async (id: number) => {
    const result = await this.activeService.Active(id);
    return {
      Success: result.Success,
      Message: result.Message,
    };
  };

  Deactivate = async (id: number) => {
    const result = await this.deActivateService.DeActivate(id);
    return {
      Success: result.Success,
      Message: result.Message,
    };
  };
}
