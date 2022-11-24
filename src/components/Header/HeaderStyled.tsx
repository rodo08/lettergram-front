import styled from "styled-components";
import mainStyleColors from "../../styles/Theme";

const HeaderStyled = styled.header`
  display: flex;
  justify-content: center;
  border-bottom: solid 1px ${mainStyleColors.primaryColor};

  .header__lettergramlogo {
    padding-top: 30px;
    padding-bottom: 32px;
  }
`;

export default HeaderStyled;
