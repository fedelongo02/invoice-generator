import styled from "styled-components";
import { theme } from "../../theme";
import { useTranslation } from "react-i18next";
import { CircleLetterC } from "lucide-react";

const FooterContainer = styled.footer`
  margin: 0;
  background-color: ${theme.colors.background.canvas};
  padding: 16px;
  text-align: center;
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;

  p {
    margin: 0;
    font-size: 0.875rem;
    color: ${theme.colors.text.secondary};
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
  }
`;

const Footer = () => {
  const { t } = useTranslation();

  return (
    <FooterContainer>
      <p>
        {t("footer.title")}{" "}
        <CircleLetterC size={16} color={theme.colors.text.secondary} />{" "}
        {new Date().getFullYear()} - {t("footer.copyright")}
      </p>
    </FooterContainer>
  );
};

export default Footer;
