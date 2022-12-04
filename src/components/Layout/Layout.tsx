import { Route, Routes } from "react-router-dom";
import NotFoundPage from "../../pages/NotFound/NotFound";
import RegisterPage from "../../pages/RegisterPage/RegisterPage";
import Header from "../Header/Header";
import LetterCardList from "../LetterCardList/LetterCardList";

const Layout = (): JSX.Element => {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<RegisterPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/letter-list" element={<LetterCardList />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
};

export default Layout;
