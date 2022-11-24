import HeaderStyled from "./HeaderStyled";

const Header = (): JSX.Element => {
  return (
    <>
      <HeaderStyled>
        <img
          src="../../images/LOGO LETTERGRAM_small-01.svg"
          width={122}
          className="header__lettergramlogo"
          alt="logo-lettergram"
        />
      </HeaderStyled>
    </>
  );
};

export default Header;
