import styled from "styled-components";
import { theme } from "../../theme";
import Logo from "./Logo";
import { useTranslation } from "react-i18next";

const Container = styled.div`
  margin: 0;
  font-family: ${theme.typography.fontFamily};
  background-color: ${theme.colors.background.canvas};
  display: flex;
  padding: 16px;
  gap: 16px;
  align-items: center;

  h2 {
    margin: 0;
    font-size: 1.25rem;
    color: ${theme.colors.text.primary};
  }
`;

const Navbar = () => {
  const { t } = useTranslation();
  return (
    <Container>
      <Logo />
      <h2>{t("navbar.title")}</h2>
    </Container>
  );
};

export default Navbar;
