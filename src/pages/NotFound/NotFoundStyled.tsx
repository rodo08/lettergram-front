import styled from "styled-components";
import mainStyleColors from "../../styles/Theme";

const NotFoundStyled = styled.div`
  color: ${mainStyleColors.clearBackground};
  width: 236px;
  margin: 0 auto;
  padding-top: 60px;

  .not-found-wrap {
    background-color: ${mainStyleColors.primaryColor};
    width: 236px;
    margin: 0 auto;
    height: 300px;
  }

  .home-link {
    padding-top: 40px;
    text-align: center;
    color: ${mainStyleColors.primaryColor};

    & a {
      text-decoration: none;
      font-weight: bold;
      color: ${mainStyleColors.primaryColor};
    }
  }

  h1 {
    padding-top: 5px;
    padding-left: 10px;
    padding-bottom: 60px;
    font-size: 44px;
    font-weight: bold;
  }

  p {
    font-size: 25px;
    padding-top: 60px;
    padding-left: 10px;
    width: 200px;
  }

  span {
    color: ${mainStyleColors.highlightColor};
  }
`;

export default NotFoundStyled;
