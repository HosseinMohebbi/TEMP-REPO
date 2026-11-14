import { PanelPageContent } from "@/Presentation/Panel/PanelPageContent";

type PanelPageProps = {
  params: Promise<{
    page: string;
  }>;
};

export default async function PanelPage({ params }: PanelPageProps) {
  const { page } = await params;
  return <PanelPageContent page={page} />;
}
