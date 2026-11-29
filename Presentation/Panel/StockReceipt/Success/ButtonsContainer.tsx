import NewReceiptButton from "@/Presentation/Panel/StockReceipt/Success/NewReceiptButton";
import PdfButton from "@/Presentation/Panel/StockReceipt/Success/PdfButton";
import PrintButton from "@/Presentation/Panel/StockReceipt/Success/PrintButton";

const ButtonsContainer = () => {
  return (
    <div dir="ltr" className="flex flex-wrap items-center justify-center gap-3">
      <PrintButton />
      <PdfButton />
      <NewReceiptButton />
    </div>
  );
};

export default ButtonsContainer;
