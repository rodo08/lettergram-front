import { Link } from "react-router-dom";
import { useAppSelector } from "../../redux/hooks";
import DetailLetterCardStyled from "./DetailLetterCardStyled";

const DetailLetterCard = (): JSX.Element => {
  const { title, image, description, location } = useAppSelector(
    (state) => state.letters.currentLetter
  );

  return (
    <DetailLetterCardStyled>
      <div></div>
      <h2>{title}</h2>
      <img src={image} alt={`${title}`} />
      <p>{description}</p>
      <p className="detail-location">{location}</p>
      <div className="home-link">
        <span>want to go back?</span> <Link to={"/home"}>click here.</Link>
      </div>
    </DetailLetterCardStyled>
  );
};

export default DetailLetterCard;
