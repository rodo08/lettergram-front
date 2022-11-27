import { useAppSelector } from "../../redux/hooks";
import Header from "../Header/Header";
import Modal from "../Modal/Modal";
import RegisterForm from "../RegisterForm/RegisterForm";

const App = () => {
  const {
    modal: { text, isError, showModal },
  } = useAppSelector((action) => action.ui);

  return (
    <>
      <div className="app">
        <Header />
        {showModal && <Modal text={""} isError={false} />}
        <RegisterForm />
      </div>
    </>
  );
};

export default App;
