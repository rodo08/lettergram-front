import React from "react";
import Header from "../Header/Header";
import HeaderStyled from "../Header/HeaderStyled";
import RegisterForm from "../RegisterForm/RegisterForm";
import RegisterFormStyled from "../RegisterForm/RegisterFormStyled";

const App = () => {
  return (
    <>
      <div className="app">
        <HeaderStyled>
          <Header />
        </HeaderStyled>
        <RegisterFormStyled>
          <RegisterForm />
        </RegisterFormStyled>
      </div>
    </>
  );
};

export default App;
