import styled from "styled-components";
import { theme } from "../../theme";

const CardContainer = styled.div`
  background-color: ${theme.colors.background};
  border: 2px solid ${theme.colors.border.default};
  padding: ${theme.spacing.small};
  margin: ${theme.spacing.small};
  border-radius: ${theme.radii.md};
  width: 90%;

  h2 {
    color: ${theme.colors.text.primary};
    font-size: 1.5rem;
    margin: 0;
  }

  p {
    color: ${theme.colors.text.secondary};
    font-size: 1rem;
    margin: 0;
  }
`;

export interface CardProps {
  title: string;
  content: string;
}

const Card = ({ title, content }: CardProps) => {
  return (
    <CardContainer>
      <h2>{title}</h2>
      <p>{content}</p>
    </CardContainer>
  );
};

export default Card;
