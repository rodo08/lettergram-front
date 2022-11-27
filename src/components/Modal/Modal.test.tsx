import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { hiddenModalActionCreator } from "../../redux/features/uiSlice/uiSlice";
import { renderWithProviders } from "../../test-utils/renderWithProvider";
import Modal from "./Modal";

const mockDispatch = jest.fn();
jest.mock("react-redux", () => ({
  ...jest.requireActual("react-redux"),
  useDispatch: () => mockDispatch,
}));

describe("Given a Modal component", () => {
  describe("When it's rendered with the text:'Register completed! welcome to lettergram!', and an image with a close action", () => {
    test("Then it should call dispatch with its action hiddenModalActionCreator", async () => {
      const expectedModalTitle = "Register completed! welcome to lettergram!";

      renderWithProviders(<Modal text={expectedModalTitle} isError={false} />);

      const closeWindowIcon = screen.queryByLabelText("Close modal info");

      await userEvent.click(closeWindowIcon!);

      expect(closeWindowIcon).toBeInTheDocument();

      expect(mockDispatch).toHaveBeenCalledWith(hiddenModalActionCreator());
    });
  });
});
