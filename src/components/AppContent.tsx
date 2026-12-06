import Navbar from "./navbar/Navbar";
import styled from "styled-components";
import { theme } from "../theme";
import Footer from "./footer/Footer";
import Header from "./header/Header";

const Container = styled.div`
  margin: 0;
  font-family: ${theme.typography.fontFamily};
`;

const AppContent = () => {
  return (
    <Container>
      <Navbar />
      <Header />
      <Footer />
    </Container>
  );
};

export default AppContent;
