import { ReactComponent as Edit } from "../../images/edit-01.svg";
import { ReactComponent as Delete } from "../../images/delete-01.svg";
import LetterCardListStyled from "./LetterCardListStyled";
import useLetter from "../../hooks/useLetter/useLetter";
import { useEffect } from "react";
import { useAppSelector } from "../../redux/hooks";

const LetterCardList = (): JSX.Element => {
  const { deleteLetters } = useLetter();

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

      {letters.map((letter) => (
        <div key={letter.id}>
          <div className="letter-card-list__texts">
            <h3>{letter.title}</h3>
          </div>
          <div className="letter-card-list__wrap">
            <img src={letter.image} alt="banff" />
            <div className="letter-card-list__buttons">
              <button aria-label="edit-button">
                <Edit width="22" />
              </button>
              <button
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
