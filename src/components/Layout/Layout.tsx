import { Navigate, Route, Routes } from "react-router-dom";
import CreateLetterPage from "../../pages/CreateLetterPage/CreateLetterPage";
import RegisterPage from "../../pages/RegisterPage/RegisterPage";
import Header from "../Header/Header";
import LetterCardListPage from "../../pages/LetterCardListPage/LetterCardListPage";
import Modal from "../Modal/Modal";
import { useAppSelector } from "../../redux/hooks";
import DetailLetterCard from "../DetailLetterCard/DetailLetterCard";
import NotFoundPage from "../../pages/NotFound/NotFound";

const Layout = (): JSX.Element => {
  const {
    modal: { showModal },
  } = useAppSelector((action) => action.ui);
  return (
    <>
      <Header />
      {showModal && <Modal />}
      <Routes>
        <Route path="/" element={<Navigate to="/register" />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/home" element={<LetterCardListPage />} />
        <Route path="/create" element={<CreateLetterPage />} />
        <Route path="/detail" element={<DetailLetterCard />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
};

export default Layout;

//NotFoundPage
