import { useEffect } from "react";
import useLetter from "../../hooks/useLetter/useLetter";
import { useAppSelector } from "../../redux/hooks";
import Header from "../Header/Header";
import LetterCardList from "../LetterCardList/LetterCardList";
import Modal from "../Modal/Modal";

const App = () => {
  const {
    modal: { showModal },
  } = useAppSelector((action) => action.ui);

  const { letters } = useAppSelector((action) => action.letters);

  const { loadLetters } = useLetter();

  useEffect(() => {
    loadLetters();
  }, [loadLetters]);

  return (
    <>
      <div className="app">
        <Header />
        {showModal && <Modal />}
        <LetterCardList letters={letters} />
      </div>
    </>
  );
};

export default App;

//<RegisterForm />
