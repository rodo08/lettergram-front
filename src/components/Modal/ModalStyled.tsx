import styled from "styled-components";
import mainStyleColors from "../../styles/Theme";

const ModalStyled = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 48px;
  background-color: ${mainStyleColors.modalSuccessColorBackground};

  div {
    position: absolute;
    background-color: ${mainStyleColors.modalSuccessColorBackground};
    font-size: 32px;
    font-weight: bolder;
    width: 236px;
    font-family: "Roboto";
    margin: 0 auto;
    padding: 10px 18px 144px 10px;
    border: solid 2px ${mainStyleColors.primaryColor};
  }

  svg {
    position: absolute;
    margin-top: 150px;
    margin-left: 20px;
    width: 30px;
    aspect-ratio: 1;
    background-color: ${mainStyleColors.modalSuccessColorBackground};
  }
`;

export default ModalStyled;
