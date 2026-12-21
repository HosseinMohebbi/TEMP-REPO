import ShipmentApiPage, {
  type ShipmentApiPageSearchParams,
} from "@/Presentation/Panel/ShipmentApi/ShipmentApiPage";

type PageProps = {
  searchParams: Promise<ShipmentApiPageSearchParams>;
};

export default function Page({ searchParams }: PageProps) {
  return <ShipmentApiPage searchParams={searchParams} />;
}
