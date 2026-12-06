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
  width: 200px;

  > div {
    display: block;
    margin: 0;

    > p {
      margin: 0;
      font-size: 0.9rem;
      color: ${theme.colors.text.secondary};
    }

    > input {
      height: 30px;
    }
  }
`;

export interface CardProps {
  content: string;
  inputType: "text" | "number" | "date";
  value?: string | number | Date;
  onChange: (value: string) => void;
}

const Card = ({ content, inputType, value, onChange }: CardProps) => {
  return (
    <CardContainer>
      <div>
        <p>{content}</p>
      </div>

      <div>
        <Input
          type={inputType}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
    </CardContainer>
  );
};

export default Card;
