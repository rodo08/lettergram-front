import styled from "styled-components";
import mainStyleColors from "../../styles/Theme";

const ButtonStyled = styled.button`
  color: ${mainStyleColors.clearBackground};
  background-color: ${mainStyleColors.primaryColor};
  margin-top: 20px;
  margin-bottom: 30px;
  width: 260px;
  height: 40px;
  border: none;
  :hover {
    background-color: ${mainStyleColors.clearBackground};
    border: 1px solid ${mainStyleColors.primaryColor};
    color: ${mainStyleColors.primaryColor};
  }
`;

export default ButtonStyled;
