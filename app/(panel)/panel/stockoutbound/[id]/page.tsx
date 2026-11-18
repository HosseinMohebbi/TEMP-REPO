import BarcodeConfirm from "@/presentation/Panel/StockOutbound/BarcodeConfirm/BarcodeConfirm";

type PageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ peopleGroupId?: string }>;
};

const page = async ({ params, searchParams }: PageProps) => {
  const { id } = await params;
  const { peopleGroupId } = await searchParams;

  return <BarcodeConfirm id={id} peopleGroupId={peopleGroupId} />;
};

export default page;
