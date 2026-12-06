import styled from "styled-components";
import { theme } from "../../../theme";

const StyledInput = styled.input`
  padding: 0.3rem;
  border-radius: 4px;
  font-size: 1rem;
  border: none;
  width: 200px;
  height: 30px;
  margin-right: 0.5rem;
  background-color: ${theme.colors.background.canvas};

  &:focus {
    outline: none;
    border-color: ${theme.colors.border.focus};
    box-shadow: 0 0 0 3px ${theme.shadows.sm};
  }
`;

export interface InputProps {
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  type: "text" | "number" | "date";
}

const Input = ({ onChange, placeholder, type }: InputProps) => {
  return (
    <StyledInput type={type} placeholder={placeholder} onChange={onChange} />
  );
};

export default Input;
