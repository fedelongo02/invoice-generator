import { useTranslation } from "react-i18next";
import Card from "./ui/Card";
import styled from "styled-components";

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

const MainContent = () => {
  const { t } = useTranslation();
  return (
    <MainContentContainer>
      <div>
        <Card content={t("invoice.input.invoiceNumber")} inputType={"number"} />
        <Card content={t("invoice.input.date")} inputType={"date"} />
        <Card content={t("invoice.input.description")} inputType={"text"} />
      </div>

      <div>
        <Card content={t("invoice.input.quantity")} inputType={"number"} />
        <Card content={t("invoice.input.unitPrice")} inputType={"number"} />
        <Card content={t("invoice.input.taxRate")} inputType={"number"} />
      </div>
    </MainContentContainer>
  );
};

export default MainContent;
