import { useAppSelector } from "../../redux/hooks";
import Layout from "../Layout/Layout";
import Modal from "../Modal/Modal";

const App = () => {
  const {
    modal: { showModal },
  } = useAppSelector((action) => action.ui);

  return (
    <>
      <div className="app">
        <Layout />
        {showModal && <Modal />}
      </div>
    </>
  );
};

export default App;
