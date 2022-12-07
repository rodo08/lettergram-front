import styled from "styled-components";
import mainStyleColors from "../../styles/Theme";

const LetterCardListStyled = styled.div`
  padding-top: 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 300px;
  margin-top: 48px;
  align-items: flex-start;
  margin: 0 auto;

  h2 {
    padding-bottom: 16px;
  }

  h3 {
    padding-bottom: 16px;
  }

  img {
    object-fit: cover;
    border: 2px solid ${mainStyleColors.primaryColor};
  }

  button {
    width: 50px;
    height: 36px;
    padding-top: 5px;
    background-color: ${mainStyleColors.highlightColor};
    border: none;
  }

  span {
    color: ${mainStyleColors.highlightColor};
  }

  .letter-card-list__texts {
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
  }

  .letter-card-list__wrap {
    display: flex;
    flex-direction: row;
    padding-bottom: 34px;
  }

  .letter-card-list__buttons {
    padding-left: 8px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  .home-link {
    text-align: center;
    color: ${mainStyleColors.primaryColor};
    padding-bottom: 40px;

    & a {
      text-decoration: none;
      font-weight: bold;
      color: ${mainStyleColors.primaryColor};
    }
  }
`;

export default LetterCardListStyled;
