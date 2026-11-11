import { CreateProviderButton } from "./CreateProviderButton";
import { ProvidersList } from "./ProvidersList";

export function ProvidersManagementPage() {
  return <ProvidersList createButton={<CreateProviderButton />} />;
}
