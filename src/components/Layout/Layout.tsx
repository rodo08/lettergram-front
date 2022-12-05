import { Navigate, Route, Routes } from "react-router-dom";
import HomePage from "../../pages/Home/HomePage";
import NotFoundPage from "../../pages/NotFound/NotFound";
import RegisterPage from "../../pages/RegisterPage/RegisterPage";
import Header from "../Header/Header";
import LetterCardList from "../LetterCardList/LetterCardList";

const Layout = (): JSX.Element => {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Navigate to="/register" />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
};

export default Layout;
