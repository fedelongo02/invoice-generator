import styled from "styled-components";
import { theme } from "../../../theme";

const StyledButton = styled.button`
  background-color: ${theme.colors.brand.primary};
  color: ${theme.colors.text.inverse};
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 0.25rem;
  cursor: pointer;
  width: 100px;
  height: 40px;

  &:hover {
    background-color: ${theme.colors.background.surface};
    color: ${theme.colors.brand.primary};
  }
`;

export interface ButtonProps {
  onClick?: () => void;
  label: string;
}

const Button = ({ onClick, label }: ButtonProps) => {
  return <StyledButton onClick={onClick}>{label}</StyledButton>;
};

export default Button;
