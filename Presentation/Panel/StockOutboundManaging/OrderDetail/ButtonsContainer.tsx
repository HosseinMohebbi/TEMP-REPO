import PdfButton from "@/Presentation/Panel/StockOutboundManaging/OrderDetail/PdfButton";
import PrintButton from "@/Presentation/Panel/StockOutboundManaging/OrderDetail/PrintButton";
import ReturnButton from "@/Presentation/Panel/StockOutboundManaging/OrderDetail/ReturnButton";

const ButtonsContainer = () => {
  return (
    <div
      dir="ltr"
      className="flex flex-wrap items-center justify-center gap-3"
    >
      <PrintButton />
      <PdfButton />
      <ReturnButton />
    </div>
  );
};

export default ButtonsContainer;
