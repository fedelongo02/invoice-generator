import { useTranslation } from "react-i18next";
import Card from "./ui/Card";
import styled from "styled-components";
import Button from "./ui/Button";
import { useState } from "react";

const MainContentContainer = styled.div`
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;

  > div {
    display: flex;
    flex-direction: row;
    gap: 1rem;
  }
`;

interface MainContentProps {
  onAddItem: (item: any) => void;
  onExportPDF?: () => void;
}

const MainContent = ({ onAddItem, onExportPDF }: MainContentProps) => {
  const { t } = useTranslation();

  const [formValues, setFormValues] = useState({
    invoiceNumber: "",
    date: "",
    description: "",
    quantity: "",
    unitPrice: "",
    taxRate: "",
  });

  const handleChange = (field: string, value: string) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
  };

  const handleAddRow = () => {
    const qty = parseFloat(formValues.quantity as string) || 0;
    const price = parseFloat(formValues.unitPrice as string) || 0;
    const tax = parseFloat(formValues.taxRate as string) || 0;

    const subtotal = qty * price;
    const taxAmount = subtotal * (tax / 100);
    const total = subtotal + taxAmount;

    const newItem = {
      invoiceNumber: formValues.invoiceNumber,
      date: formValues.date,
      description: formValues.description,
      quantity: qty,
      unitPrice: price,
      taxRate: tax,
      subtotal: subtotal.toFixed(2),
      taxAmount: taxAmount.toFixed(2),
      total: total.toFixed(2),
    };

    onAddItem(newItem);

    setFormValues({
      invoiceNumber: "",
      date: "",
      description: "",
      quantity: "",
      unitPrice: "",
      taxRate: "",
    });
  };

  return (
    <MainContentContainer>
      <div>
        <Card
          content={t("invoice.input.description")}
          inputType={"text"}
          value={formValues.description}
          onChange={(val) => handleChange("description", val)}
        />
        <Card
          content={t("invoice.input.quantity")}
          inputType={"number"}
          value={formValues.quantity}
          onChange={(val) => handleChange("quantity", val)}
        />
      </div>

      <div>
        <Card
          content={t("invoice.input.unitPrice")}
          inputType={"number"}
          value={formValues.unitPrice}
          onChange={(val) => handleChange("unitPrice", val)}
        />
        <Card
          content={t("invoice.input.taxRate")}
          inputType={"number"}
          value={formValues.taxRate}
          onChange={(val) => handleChange("taxRate", val)}
        />
      </div>
      <div>
        <Button label={t("common.add")} onClick={handleAddRow} />
      </div>
      <div>
        <Button
          label={t("common.download")}
          onClick={() => {
            if (onExportPDF) {
              onExportPDF();
            }
          }}
        />
      </div>
    </MainContentContainer>
  );
};

export default MainContent;
