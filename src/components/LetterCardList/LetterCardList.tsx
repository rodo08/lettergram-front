import { ReactComponent as Delete } from "../../images/delete-01.svg";
import LetterCardListStyled from "./LetterCardListStyled";
import useLetter from "../../hooks/useLetter/useLetter";
import { useEffect } from "react";
import { useAppSelector } from "../../redux/hooks";
import { Link } from "react-router-dom";

const LetterCardList = (): JSX.Element => {
  const { deleteLetters, getLetterById } = useLetter();

  const { letters } = useAppSelector((state) => state.letters);
  const { loadLetters } = useLetter();

  useEffect(() => {
    loadLetters();
  }, [loadLetters]);
  return (
    <LetterCardListStyled>
      <h2 aria-label="my letters">
        my <span>letters</span>.
      </h2>
      <div className="home-link">
        <span>all done?</span> <Link to={"/create"}>click here to create.</Link>
      </div>

      {letters.map((letter) => (
        <div key={letter.id}>
          <button
            className="cardlist-detail"
            onClick={() => getLetterById(letter.id)}
          >
            <div className="letter-card-list__texts">
              <h3>{letter.title}</h3>
            </div>
          </button>

          <div className="letter-card-list__wrap">
            <img width={242} height={142} src={letter.image} alt="banff" />
            <div className="letter-card-list__buttons">
              <button
                className="delete-button"
                aria-label="delete button"
                onClick={() => deleteLetters(letter.id)}
              >
                <Delete width="22" />
              </button>
            </div>
          </div>
        </div>
      ))}
    </LetterCardListStyled>
  );
};

export default LetterCardList;
