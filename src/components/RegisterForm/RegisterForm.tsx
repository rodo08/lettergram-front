const RegisterForm = (): JSX.Element => {
  return (
    <>
      <p>
        {" "}
        <span className="register-form__highlight">welcome</span>, please log in
        to continue.
      </p>
      <div className="loginFormStyle__wrap"></div>
      <form action="">
        <label htmlFor="username">username</label>
        <input
          type="text"
          id="username"
          placeholder="write your username here"
        />
        <label htmlFor="password">password</label>
        <input
          type="text"
          id="username"
          placeholder="write your password here"
        />
      </form>
    </>
  );
};

export default RegisterForm;
