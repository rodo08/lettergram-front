const RegisterForm = (): JSX.Element => {
  return (
    <>
      <span className="register-form__upper-text">
        {" "}
        to register please fill the following:
      </span>
      <div className="registerFormStyle__wrap">
        <form action="">
          <label htmlFor="username">username</label>
          <input type="text" id="username" placeholder="choose an username" />
          <label htmlFor="password">password</label>
          <input type="text" id="username" placeholder="choose a password" />
          <label htmlFor="email">email</label>
          <input type="text" id="email" placeholder="provide a valid email" />
        </form>
        <button className="register-form__button">register</button>
      </div>
      <span className="register-form__redirection">
        already registered?{" "}
        <a
          className="register-form__login-link"
          href="https://media0.giphy.com/media/cklPOHnHepdwBLRnQp/giphy.gif?cid=790b761170009059e7a4f99e8001266988b31d1fecbd2192&rid=giphy.gif&ct=g"
        >
          log in!
        </a>
      </span>
    </>
  );
};

export default RegisterForm;
