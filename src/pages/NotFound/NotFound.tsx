import { Link } from "react-router-dom";
import NotFoundStyled from "./NotFoundStyled";

const NotFoundPage = () => {
  return (
    <NotFoundStyled>
      <div className="not-found-wrap">
        <h1 aria-label="error 404">
          error <span>404.</span>
        </h1>
        <p>
          we couldn't find that, please try again with a valid{" "}
          <span>request.</span>{" "}
        </p>
      </div>
      <div className="home-link">
        <span>what next?</span>{" "}
        <Link to={"/letter-list"}>go to my letters.</Link>
      </div>
    </NotFoundStyled>
  );
};

export default NotFoundPage;
