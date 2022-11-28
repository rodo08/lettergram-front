import { UiState } from "../../../types/types";
import {
  hiddenModalActionCreator,
  setLoadingFalseActionCreator,
  setLoadingTrueActionCreator,
  showModalActionCreator,
  uiReducer,
} from "./uiSlice";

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

describe("Given a uiReducer hiddenModal", () => {
  describe("When it's invoked when there's a state with showModal is true", () => {
    test("Then it should return a copy of the initial state and showModalError with showModal: false", () => {
      const expectedUiState = {
        modal: {
          isError: false,
          text: "",
          showModal: false,
        },
        isLoading: false,
      };

      const newUiState = uiReducer(
        mockUiInitialState,
        hiddenModalActionCreator()
      );

      expect(newUiState.modal).toStrictEqual(expectedUiState.modal);
    });
  });
});

describe("Given a uiReducer setLoadingTrue", () => {
  describe("When it is invoked it receives the initial ui state mockUiState with isLoading", () => {
    test("Then it should return a copy of the initial state with setLoadingTrue and isLoading: true", () => {
      const expectedUiState = {
        ...mockUiInitialState,
        isLoading: true,
      };

      const newUiState = uiReducer(
        mockUiInitialState,
        setLoadingTrueActionCreator()
      );

      expect(newUiState).toStrictEqual(expectedUiState);
    });
  });
});

describe("Given a uiReducer setLoadingFalse", () => {
  describe("When it is invoked it receives the initial ui state mockUiState with isLoading", () => {
    test("Then it shouldreturn a copy of the initial state with setoadinfFalse and isLoading: false", () => {
      const expectedUiState = {
        ...mockUiInitialState,
        isLoading: false,
      };
      const newUiState = uiReducer(
        mockUiInitialState,
        setLoadingFalseActionCreator()
      );

      expect(newUiState).toStrictEqual(expectedUiState);
    });
  });
});
