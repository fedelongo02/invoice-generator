import styled from "styled-components";
import { theme } from "../../../theme";

const StyledInput = styled.input`
  padding: 0.3rem;
  border-radius: 4px;
  font-size: 1rem;
  border: none;
  box-sizing: border-box;
  width: 100%;
  height: 30px;
  margin: 0;
  background-color: ${theme.colors.background.canvas};

  &:focus {
    outline: none;
    border-color: ${theme.colors.border.focus};
    box-shadow: 0 0 0 3px ${theme.shadows.sm};
  }
`;

export interface InputProps {
  placeholder?: string;
  type: "text" | "number" | "date";
  value?: string | number | Date;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const Input = ({ placeholder, type, value, onChange }: InputProps) => {
  const formatValue = (val: string | number | Date | undefined) => {
    if (val instanceof Date) {
      return val.toISOString().split("T")[0];
    }
    return val ?? "";
  };

  return (
    <StyledInput
      type={type}
      placeholder={placeholder}
      value={formatValue(value)}
      onChange={onChange}
    />
  );
};

export default Input;
