import { PlaceholderPage } from "@/presentation/Panel/PlaceholderPage";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function Page({ params }: PageProps) {
  const { id } = await params;

  return <PlaceholderPage title={`جزئیات خروج انبار ${id}`} />;
}
