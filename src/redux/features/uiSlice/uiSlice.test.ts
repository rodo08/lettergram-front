import { UiState } from "../../../types/types";
import { showModalActionCreator, uiReducer } from "./uiSlice";

const mockUiInitialState: UiState = {
  modal: {
    text: "",
    showModal: false,
    isError: false,
  },
  isLoading: false,
};

describe("Given a uiReducer showModal", () => {
  describe("When it receives an empty initial state and a showModal action with text 'something went wrong' and isError at true", () => {
    test("Then it should return a new state with the received text and isError as true", () => {
      const expectedUiState = {
        modal: {
          text: "something went wrong",
          showModal: true,
          isError: true,
        },
        isLoading: false,
      };
      const expectedActionPayload = {
        isError: true,
        text: "something went wrong",
      };

      const newUiState = uiReducer(
        mockUiInitialState,
        showModalActionCreator(expectedActionPayload)
      );

      expect(newUiState.modal).toStrictEqual(expectedUiState.modal);
    });
  });
});
