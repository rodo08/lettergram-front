import styled from "styled-components";
import mainStyleColors from "../../styles/Theme";

const DetailLetterCardStyled = styled.div`
  display: flex;
  justify-content: center;
  flex-direction: column;

  .detail-location {
    color: ${mainStyleColors.highlightColor};
  }

  .home-link {
    padding-top: 20px;
    padding-bottom: 60px;
    text-align: center;
    color: ${mainStyleColors.primaryColor};

    & a {
      text-decoration: none;
      font-weight: bold;
      color: ${mainStyleColors.primaryColor};
    }
  }

  h2 {
    color: ${mainStyleColors.clearBackground};
    background-color: ${mainStyleColors.primaryColor};
    font-weight: 700;
    font-size: large;
    padding-top: 8px;
    padding-bottom: 8px;
    padding-left: 20px;
  }

  img {
    object-fit: cover;
  }

  p {
    font-size: 14px;
    font-weight: 100;
    color: ${mainStyleColors.clearBackground};
    background-color: ${mainStyleColors.primaryColor};
    padding-top: 8px;
    padding-bottom: 8px;
    padding-left: 20px;
    padding-right: 20px;

    border-bottom: 1px solid ${mainStyleColors.lightGrey};
  }
`;

export default DetailLetterCardStyled;
