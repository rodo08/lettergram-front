import styled from "styled-components";
import mainStyleColors from "../../styles/Theme";

export const RegisterFormStyled = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  border-bottom: solid 1px ${mainStyleColors.primaryColor};

  input {
    background-color: ${mainStyleColors.clearBackground};
    border: 0;
    height: 40px;
    width: 260px;
  }

  input::placeholder {
    padding-left: 8px;
  }

  .register-form__top {
    padding-top: 30px;
    padding-bottom: 20px;
  }

  .register-form__bottom {
    padding-bottom: 40px;
  }

  div {
    display: flex;
    justify-content: center;
  }

  .register-form__upper-text {
    display: flex;
    justify-content: center;
    padding-top: 42px;
    padding-bottom: 20px;
  }

  label {
    height: 40px;
    color: ${mainStyleColors.clearBackground};
    background-color: ${mainStyleColors.highlightColor};
    line-height: 40px;
    padding-left: 8px;
  }

  .register-form__redirection {
    display: flex;
    justify-content: center;
    color: ${mainStyleColors.highlightColor};
    padding-top: 0;
    padding-bottom: 28px;
  }

  .register-form__login-link {
    text-align: center;
    text-decoration: none;
    color: ${mainStyleColors.primaryColor};
    font-weight: bold;
  }
`;

export const FormStyled = styled.form`
  border: solid 1px ${mainStyleColors.highlightColor};
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: 262px;
`;

export const ButtonStyled = styled.button`
  color: ${mainStyleColors.clearBackground};
  background-color: ${mainStyleColors.primaryColor};
  margin-top: 20px;
  margin-bottom: 30px;
  width: 260px;
  height: 40px;
  border: none;
`;
