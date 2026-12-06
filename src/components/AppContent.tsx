import Navbar from "./navbar/Navbar";
import styled from "styled-components";
import { theme } from "../theme";
import Footer from "./footer/Footer";
import Header from "./header/Header";
import Main from "./main/Main";

const Container = styled.div`
  margin: 0;
  font-family: ${theme.typography.fontFamily};
`;

const AppContent = () => {
  return (
    <Container>
      <Navbar />
      <Header />
      <Main />
      <Footer />
    </Container>
  );
};

export default AppContent;
