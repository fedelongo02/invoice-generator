import styled from "styled-components";
import MainContent from "./MainContent";

const MainContainer = styled.main`
  display: flex;
  flex-direction: row;
  justify-content: center;
`;

const Main = () => {
  return (
    <MainContainer>
      <MainContent />
    </MainContainer>
  );
};

export default Main;
