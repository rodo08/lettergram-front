import { screen } from "@testing-library/react";
import { renderWithProviders } from "../../test-utils/renderWithProvider";
import RegisterPage from "./RegisterPage";

describe("Given a RegisterPage", () => {
  describe("When its rendered", () => {
    test("Then it should show a RegisterForm component with an 'username' input", () => {
      const expectedText = "username";

      renderWithProviders(<RegisterPage />);
      const usernameInput = screen.queryByLabelText(expectedText);

      expect(usernameInput).toBeInTheDocument();
    });
  });
});
