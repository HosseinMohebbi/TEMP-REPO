export interface IChangeProviderStatusService {
  Activate: (id: number) => Promise<{ Success: boolean; Message: string }>;
  Deactivate: (id: number) => Promise<{ Success: boolean; Message: string }>;
}
