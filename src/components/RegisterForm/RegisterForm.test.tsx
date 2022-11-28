import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import useUser from "../../hooks/useUser/useUser";
import { renderWithProviders } from "../../test-utils/renderWithProvider";
import RegisterForm from "./RegisterForm";

jest.mock("../../hooks/useUser/useUser", () => {
  const registerUser = jest.fn();
  return () => ({ registerUser });
});

describe("Given a register form component", () => {
  const usernameInputLabel = "username";
  const passwordInputLabel = "password";
  const emailInputLabel = "email";
  const buttonText = "register";

  describe("When it's rendered", () => {
    test("Then it should show an input for a username, password, email, and a button with the text 'register'", async () => {
      const { registerUser } = useUser();

      renderWithProviders(<RegisterForm />);

      const usernameInput = screen.queryByRole("textbox", {
        name: usernameInputLabel,
      })!;
      const passwordInput = screen.getByLabelText(passwordInputLabel);
      const emailInput = screen.queryByRole("textbox", {
        name: emailInputLabel,
      })!;
      const button = screen.queryByRole("button", { name: buttonText })!;

      await userEvent.type(usernameInput, "rodrigo");
      await userEvent.type(passwordInput, "123456");
      await userEvent.type(emailInput, "rodrigo@rodrigo.com");

      await userEvent.click(button);
      expect(registerUser).toHaveBeenCalled();
      expect(usernameInput).toBeInTheDocument();
      expect(passwordInput).toBeInTheDocument();
      expect(emailInput).toBeInTheDocument();
      expect(button).toBeInTheDocument();
    });
  });
});
