import { useTranslation } from "react-i18next";
import Button from "./Button";
import Input from "./Input";
import styled from "styled-components";
import { theme } from "../../../theme";

const CardContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  border: 2px solid ${theme.colors.border.default};
  border-radius: 8px;
  padding: 1rem;
  background-color: ${theme.colors.background.surface};
  width: 300px;

  > div {
    display: block;
  }
`;

export interface CardProps {
  content: string;
  inputType: "text" | "number" | "date";
}

const Card = ({ content, inputType }: CardProps) => {
  const { t } = useTranslation();
  return (
    <CardContainer>
      <div>
        <p>{content}</p>
      </div>

      <div>
        <Input type={inputType} />
        <Button
          label={t("common.add")}
          onClick={() => alert("Button clicked!")}
        />
      </div>
    </CardContainer>
  );
};

export default Card;
