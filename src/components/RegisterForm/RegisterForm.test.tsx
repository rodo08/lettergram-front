import { screen } from "@testing-library/react";
import { renderWithProviders } from "../../test-utils/renderWithProvider";
import RegisterForm from "./RegisterForm";

describe("Given a register form component", () => {
  const usernameInputLabel = "username";
  const passwordInputLabel = "password";
  const emailInputLabel = "email";
  const buttonText = "register";

  describe("When it's rendered", () => {
    test("Then it should show an input for a username, password, email, and a button with the text 'register'", () => {
      renderWithProviders(<RegisterForm />);

      const usernameInput = screen.queryByRole("textbox", {
        name: usernameInputLabel,
      });
      const passwordInput = screen.getByLabelText(passwordInputLabel);
      const emailInput = screen.queryByRole("textbox", {
        name: emailInputLabel,
      });
      const button = screen.queryByRole("button", { name: buttonText });

      expect(usernameInput).toBeInTheDocument();
      expect(passwordInput).toBeInTheDocument();
      expect(emailInput).toBeInTheDocument();
      expect(button).toBeInTheDocument();
    });
  });
});
