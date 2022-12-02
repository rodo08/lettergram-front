import { useEffect } from "react";
import useLetter from "../../hooks/useLetter/useLetter";
import { useAppSelector } from "../../redux/hooks";
import Header from "../Header/Header";
import Modal from "../Modal/Modal";
import RegisterForm from "../RegisterForm/RegisterForm";

const App = () => {
  const {
    modal: { showModal },
  } = useAppSelector((action) => action.ui);

  const { loadLetters } = useLetter();

  useEffect(() => {
    loadLetters();
  }, [loadLetters]);

  return (
    <>
      <div className="app">
        <Header />
        {showModal && <Modal />}
        <RegisterForm />
      </div>
    </>
  );
};

export default App;
