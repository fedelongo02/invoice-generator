import styled from "styled-components";
import MainContent from "./MainContent";
import Anteprima from "./Anteprima";
import { useState } from "react";
import { useExport } from "../../hooks/useExport";

const MainContainer = styled.main`
  display: flex;
  flex-direction: row;
  justify-content: center;
`;

export interface InvoiceItem {
  quantity: number;
  description: string;
  unitprice: number;
  subtotal: number;
  taxrate: number;
  taxamount: number;
  total: number;
}

const Main = () => {
  const [items, setItems] = useState<InvoiceItem[]>([]);
  const { toPDF, targetRef } = useExport("fattura.pdf");

  const [invoiceNumber] = useState(() =>
    Math.floor(100000 + Math.random() * 900000),
  );

  const handleAddItem = (newItem: InvoiceItem) => {
    setItems((prev) => [...prev, newItem]);
  };

  return (
    <MainContainer>
      <MainContent onAddItem={handleAddItem} onExportPDF={() => toPDF()} />
      <Anteprima
        items={items}
        invoiceNumber={invoiceNumber}
        pdfRef={targetRef}
      />
    </MainContainer>
  );
};

export default Main;
