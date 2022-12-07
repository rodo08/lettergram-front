import styled from "styled-components";
import mainStyleColors from "../../styles/Theme";

const ModalStyled = styled.div`
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: fixed;

  div {
    display: flex;
    position: absolute;
    flex-direction: column;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-size: 32px;
    font-weight: bolder;
    width: 236px;
    font-family: "Roboto";
    margin: 0 auto;
    padding: 10px 18px 144px 10px;
    border: solid 2px ${mainStyleColors.primaryColor};
  }

  svg {
    background-color: ${mainStyleColors.modalSuccessColorBackground};
    position: absolute;
    margin-top: 140px;
    margin-left: 5px;
    width: 40px;
    aspect-ratio: 1;
    cursor: pointer;
  }

  .success {
    .modal__close {
      margin-left: 10px;
    }
    background-color: ${mainStyleColors.modalSuccessColorBackground};
  }

  .error {
    .modal__close {
      margin-left: 60px;
      background-color: ${mainStyleColors.modalErrorColorBackground};
    }
    background-color: ${mainStyleColors.modalErrorColorBackground};
  }
`;

export default ModalStyled;
