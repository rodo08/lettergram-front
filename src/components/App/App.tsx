import React from "react";
import Header from "../Header/Header";
import HeaderStyled from "../Header/HeaderStyled";
import RegisterForm from "../RegisterForm/RegisterFrom";

const App = () => {
  return (
    <>
      <div className="app">
        <HeaderStyled>
          <Header />
        </HeaderStyled>
        <RegisterForm />
      </div>
    </>
  );
};

export default App;
