import { Package } from "lucide-react";
import ImageHandler from "@/Presentation/components/ImageHandler";

type Props = {
  Files: { Id: number }[];
};

function ImageList({ Files }: Props) {
  const mainFileId = Files.find((file) => file.Id > 0)?.Id ?? null;

  if (mainFileId == null) {
    return (
      <div className="flex aspect-square w-full items-center justify-center rounded-2xl border border-border bg-surface text-muted">
        <Package className="size-10" strokeWidth={1.6} aria-hidden />
      </div>
    );
  }

  return (
    <div className="overflow-hidden">
      <ImageHandler
        fileId={mainFileId}
        alt=""
        width={480}
        height={480}
        className="aspect-[3/4] w-full object-contain p-3"
        unoptimized
      />
    </div>
  );
}

export default ImageList;
