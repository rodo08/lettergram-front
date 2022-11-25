import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Button from "./Button";

describe("Given a Button component", () => {
  describe("When it is rendered with the text 'register' and an action", () => {
    test("Then it should show a button on the screen with the received text and the action on click", async () => {
      const buttonText = "register";

      const buttonAction = jest.fn();

      render(<Button text={buttonText} action={buttonAction} ariaLabel={""} />);

      const renderedButton = screen.queryByRole("button", {
        name: buttonText,
      });

      await userEvent.click(renderedButton!);

      expect(renderedButton).toBeInTheDocument();
      expect(buttonAction).toHaveBeenCalled();
    });
  });
});
