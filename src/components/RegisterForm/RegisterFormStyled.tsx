import styled from "styled-components";
import mainStyleColors from "../../styles/Theme";

const RegisterFormStyled = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;

  .registerFormStyle__wrap {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .register-form__highlight {
    color: ${mainStyleColors.primaryColor};
  }

  form {
    border: solid 1px ${mainStyleColors.highlightColor};
    display: flex;
    flex-direction: column;
    justify-content: center;
    width: 262px;
  }

  input {
    background-color: ${mainStyleColors.clearBackground};
    border: 0;
    height: 40px;
    width: 260px;
  }

  input::placeholder {
    padding-left: 8px;
  }

  .register-form__upper-text {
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

  .register-form__button {
    color: ${mainStyleColors.clearBackground};
    background-color: ${mainStyleColors.primaryColor};
    margin-top: 20px;
    margin-bottom: 30px;
    width: 260px;
    height: 40px;
    border: none;
  }

  .register-form__redirection {
    color: ${mainStyleColors.highlightColor};
    padding-top: 0;
    padding-bottom: 28px;
  }

  .register-form__login-link {
    text-decoration: none;
    color: ${mainStyleColors.primaryColor};
    font-weight: bold;
  }
`;

export default RegisterFormStyled;
