import ImageList from "@/Presentation/Panel/AdminStock/Product/ImageList";

type Props = {
  Files: { Id: number }[];
};

function ImageContainer({ Files }: Props) {
  return (
    <div className="w-1/4 ">
      <ImageList Files={Files} />
    </div>
  );
}

export default ImageContainer;
