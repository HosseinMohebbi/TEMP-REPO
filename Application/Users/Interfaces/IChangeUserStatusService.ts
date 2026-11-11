export interface IChangeUserStatusService {
  Activate: (id: number) => Promise<{ Success: boolean; Message: string }>;
  Deactivate: (id: number) => Promise<{ Success: boolean; Message: string }>;
}
