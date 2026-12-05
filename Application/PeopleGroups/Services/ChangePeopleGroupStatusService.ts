import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import { ActivePeopleGroupService } from "./ActivePeopleGroupService";
import { DeActivatePeopleGroupService } from "./DeActivatePeopleGroupService";
import type { ChangePeopleGroupStatusServiceOutputDTO } from "../DTOs/Output/ChangePeopleGroupStatusServiceOutputDTO";
import type { IChangePeopleGroupStatusService } from "../Interfaces/IChangePeopleGroupStatusService";

export class ChangePeopleGroupStatusService
  implements IChangePeopleGroupStatusService
{
  private readonly activeService: ActivePeopleGroupService;
  private readonly deActivateService: DeActivatePeopleGroupService;

  constructor(http: IHttpMethod) {
    this.activeService = new ActivePeopleGroupService(http);
    this.deActivateService = new DeActivatePeopleGroupService(http);
  }

  Activate = async (
    id: number,
  ): Promise<ChangePeopleGroupStatusServiceOutputDTO> => {
    const result = await this.activeService.Active(id);
    return {
      Success: result.Success,
      Message: result.Message,
    };
  };

  Deactivate = async (
    id: number,
  ): Promise<ChangePeopleGroupStatusServiceOutputDTO> => {
    const result = await this.deActivateService.DeActivate(id);
    return {
      Success: result.Success,
      Message: result.Message,
    };
  };
}
