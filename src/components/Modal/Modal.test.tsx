import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { initialLettersState, initialState } from "../../hooks/mocks/storeMock";
import { hiddenModalActionCreator } from "../../redux/features/uiSlice/uiSlice";
import { store } from "../../redux/store";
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
      renderWithProviders(<Modal />, { store });

      const closeWindowIcon = screen.queryByLabelText("Close modal info");

      await userEvent.click(closeWindowIcon!);

      expect(closeWindowIcon).toBeInTheDocument();

      expect(mockDispatch).toHaveBeenCalledWith(hiddenModalActionCreator());
    });

    describe("When its rendered and receives a text: 'It's not possible to register'", () => {
      test("Then it should show the text: 'It's not possible to register' in the screen", async () => {
        const modalText = "It's not possible to register' in the screen";

        renderWithProviders(<Modal />, {
          preloadedState: {
            ui: {
              modal: {
                text: modalText,
                isError: true,
                showModal: false,
              },
              isLoading: false,
            },
            user: initialState,
            letters: initialLettersState,
          },
        });

        const modalMessage = screen.getByText(modalText);

        expect(modalMessage).toBeInTheDocument();
      });
    });
  });
});
