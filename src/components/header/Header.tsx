import { useTranslation } from "react-i18next";
import { theme } from "../../theme";
import Card from "./Card";
import styled from "styled-components";

const HeaderContainer = styled.header`
  background-color: ${theme.colors.background};
  display: flex;
  justify-content: center;
`;

const Header = () => {
  const { t } = useTranslation();
  return (
    <HeaderContainer>
      <Card title={t("header.title")} content={t("header.content")} />
    </HeaderContainer>
  );
};

export default Header;
