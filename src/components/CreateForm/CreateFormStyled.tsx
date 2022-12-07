import styled from "styled-components";
import mainStyleColors from "../../styles/Theme";

const CreateFormStyled = styled.form`
  display: flex;
  flex-direction: column;
  align-items: center;
  border: none;

  .wrapper {
    display: flex;
  }

  .wrapper__title {
    font-weight: bold;
  }

  .home-link {
    text-align: center;
    color: ${mainStyleColors.primaryColor};

    & a {
      text-decoration: none;
      font-weight: bold;
      color: ${mainStyleColors.primaryColor};
      :hover {
        color: ${mainStyleColors.highlightColor};
      }
    }
  }

  h2 {
    padding-top: 36px;
    padding-bottom: 20px;
  }

  span {
    color: ${mainStyleColors.highlightColor};
  }
  input {
    background-color: ${mainStyleColors.clearBackground};
    border: ${mainStyleColors.primaryColor} solid 1px;
    padding-left: 8px;
    height: 40px;
    width: 260px;
    font-size: 16px;
  }

  label {
    height: 40px;
    color: ${mainStyleColors.primaryColor};
    line-height: 40px;
    padding-left: 8px;
    display: block;
  }
`;

export default CreateFormStyled;
