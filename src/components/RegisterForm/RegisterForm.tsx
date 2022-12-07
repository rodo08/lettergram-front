import { useState } from "react";
import useUser from "../../hooks/useUser/useUser";
import { UserRegisterData } from "../../types/types";
import Button from "../Button/Button";
import { FormStyled, RegisterFormStyled } from "./RegisterFormStyled";

const RegisterForm = (): JSX.Element => {
  const { registerUser } = useUser();

  const intialFormData: UserRegisterData = {
    username: "",
    password: "",
    email: "",
  };

  const [formData, setFormData] = useState(intialFormData);

  const handleInputChange = (
    event:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [event.target.id]: event.target.value,
    });
  };

  const sendUSers = async (event: React.SyntheticEvent) => {
    event.preventDefault();

    const formDataToSubmit: UserRegisterData = {
      username: formData.username,
      password: formData.password,
      email: formData.email,
    };
    await registerUser(formDataToSubmit);
  };

  const isFormEmpty = () => {
    return Object.values(formData).some((data) => data === "");
  };

  return (
    <RegisterFormStyled>
      <span className="register-form__top">
        {" "}
        to register please fill the following:
      </span>
      <FormStyled onSubmit={sendUSers}>
        <div className="register-form__form-stroke">
          <label htmlFor="username">username</label>
          <input
            minLength={6}
            type="text"
            autoComplete="off"
            id="username"
            placeholder="choose an username"
            onChange={handleInputChange}
          />
          <label htmlFor="password">password</label>
          <input
            minLength={6}
            type="password"
            autoComplete="off"
            id="password"
            placeholder="choose a password"
            onChange={handleInputChange}
          />
          <label htmlFor="email">email</label>
          <input
            type="text"
            autoComplete="off"
            id="email"
            placeholder="provide a valid email"
            onChange={handleInputChange}
          />
        </div>
        <Button
          text="register"
          action={() => {}}
          ariaLabel={"register"}
          isDisabled={isFormEmpty()}
        />
      </FormStyled>

      <span className="register-form__bottom">
        already registered? <span className="link">Log in!</span>
      </span>
    </RegisterFormStyled>
  );
};

export default RegisterForm;
