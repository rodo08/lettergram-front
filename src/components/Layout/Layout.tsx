import { Navigate, Route, Routes } from "react-router-dom";
import CreateLetterPage from "../../pages/CreateLetterPage/CreateLetterPage";
import NotFoundPage from "../../pages/NotFound/NotFound";
import RegisterPage from "../../pages/RegisterPage/RegisterPage";
import Header from "../Header/Header";
import LetterCardListPage from "../../pages/LetterCardListPage/LetterCardListPage";

const Layout = (): JSX.Element => {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Navigate to="/register" />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/home" element={<LetterCardListPage />} />
        <Route path="/create" element={<CreateLetterPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
};

export default Layout;
