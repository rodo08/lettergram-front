import { Navigate, Route, Routes } from "react-router-dom";
import NotFoundPage from "../../pages/NotFound/NotFound";
import RegisterPage from "../../pages/RegisterPage/RegisterPage";
import CreateForm from "../CreateForm/CreateForm";
import Header from "../Header/Header";

const Layout = (): JSX.Element => {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Navigate to="/register" />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/home" element={<CreateForm />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
};

export default Layout;
