import { ReactComponent as Edit } from "../../images/edit-01.svg";
import { ReactComponent as Delete } from "../../images/delete-01.svg";
import LetterCardListStyled from "./LetterCardListStyled";
import { Letter } from "../../types/letterTypes";
import useLetter from "../../hooks/useLetter/useLetter";
import { useEffect } from "react";

interface LetterCardListProps {
  letters: Letter[];
}

const LetterCardList = ({ letters }: LetterCardListProps): JSX.Element => {
  const { loadLetters } = useLetter();

  useEffect(() => {
    loadLetters();
  }, [loadLetters]);
  return (
    <>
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
                <button>
                  <Edit width="22" />
                </button>
                <button>
                  <Delete width="22" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </LetterCardListStyled>
    </>
  );
};

export default LetterCardList;
