import Button from "../Button/Button";
import { FormStyled, RegisterFormStyled } from "./RegisterFormStyled";

const RegisterForm = (): JSX.Element => {
  return (
    <RegisterFormStyled>
      <span className="register-form__top">
        {" "}
        to register please fill the following:
      </span>
      <FormStyled>
        <div className="register-form__form-stroke">
          <label htmlFor="username">username</label>
          <input type="text" id="username" placeholder="choose an username" />
          <label htmlFor="password">password</label>
          <input
            type="password"
            id="username"
            placeholder="choose a password"
          />
          <label htmlFor="email">email</label>
          <input type="text" id="email" placeholder="provide a valid email" />
        </div>
        <Button text="register" action={() => {}} ariaLabel={""} />
      </FormStyled>

      <span className="register-form__bottom">
        already registered?{" "}
        <a className="" href="https:www.google.com">
          log in!
        </a>
      </span>
    </RegisterFormStyled>
  );
};

export default RegisterForm;
