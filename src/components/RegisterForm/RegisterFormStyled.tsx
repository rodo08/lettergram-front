import styled from "styled-components";
import mainStyleColors from "../../styles/Theme";

export const RegisterFormStyled = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  border: none;

  input {
    background-color: ${mainStyleColors.clearBackground};
    border: 0;
    padding-left: 8px;
    height: 40px;
    width: 260px;
    font-size: 16px;
  }

  .register-form__top {
    padding-top: 30px;
    padding-bottom: 20px;
  }

  .register-form__bottom {
    padding-bottom: 30px;
    text-decoration: none;
    color: ${mainStyleColors.highlightColor};
  }

  .register-form__upper-text {
    display: flex;
    justify-content: center;
    padding-top: 42px;
    padding-bottom: 20px;
  }

  .link {
    font-weight: bold;
    text-decoration: none;
    color: ${mainStyleColors.primaryColor};
  }

  label {
    height: 40px;
    color: ${mainStyleColors.clearBackground};
    background-color: ${mainStyleColors.highlightColor};
    line-height: 40px;
    padding-left: 8px;
    display: block;
  }

  .register-form__redirection {
    display: flex;
    justify-content: center;
    color: ${mainStyleColors.highlightColor};
    padding-top: 0;
    padding-bottom: 28px;
  }

  .register-form__form-stroke {
    border: 1px solid ${mainStyleColors.highlightColor};
  }
`;

export const FormStyled = styled.form`
  border: none;
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: 262px;
`;
