import { Navigate, Route, Routes } from "react-router-dom";
import CreateLetterPage from "../../pages/CreateLetterPage/CreateLetterPage";
import NotFoundPage from "../../pages/NotFound/NotFound";
import RegisterPage from "../../pages/RegisterPage/RegisterPage";
import Header from "../Header/Header";
import HomePage from "../../pages/Home/HomePage";
import LetterCardListPage from "../../pages/LetterCardListPage/LetterCardListPage";

const Layout = (): JSX.Element => {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/" element={<Navigate to="/register" />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/home" element={<CreateLetterPage />} />
        <Route path="/letter-list" element={<LetterCardListPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
};

export default Layout;
