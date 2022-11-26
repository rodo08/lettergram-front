import React from "react";
import Header from "../Header/Header";
import Modal from "../Modal/Modal";
import RegisterForm from "../RegisterForm/RegisterForm";

const App = () => {
  return (
    <>
      <div className="app">
        <Header />
        <Modal />
        <RegisterForm />
      </div>
    </>
  );
};

export default App;
