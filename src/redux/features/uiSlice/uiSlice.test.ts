import { emptyModalMock } from "../../../hooks/mocks/uiMocks";
import {
  closeModalActionCreator,
  openModalActionCreator,
  uiReducer,
} from "./uiSlice";

describe("Given a uiReducer", () => {
  describe("When it receives an initial state with an empty modal and 'unknown' action", () => {
    const unknownAction = {
      type: "unknownAction",
      payload: emptyModalMock,
    };

    const currentUiState = emptyModalMock;

    const newUiState = uiReducer(currentUiState, unknownAction);

    expect(newUiState).toStrictEqual(currentUiState);
  });
});

describe("When it recieves an initial state and 'openModal' action with a modal with 'register was successful'", () => {
  test("Then it should return a new state with the modal received", () => {
    const currentUiState = { modal: "" };
    const modalText = "register was successful";

    const expectedUiState = { ...currentUiState, modal: modalText };

    const newUiState = uiReducer(
      currentUiState,
      openModalActionCreator(modalText)
    );

    expect(newUiState).toStrictEqual(expectedUiState);
  });
});

describe("When it recieves an initial state and 'closeModal' action with a modal with 'register was successful'", () => {
  test("Then it should return a new state with an empty modal", () => {
    const currentUiState = { modal: "register was successful" };

    const expectedUiState = { ...currentUiState, modal: "" };

    const newUiState = uiReducer(currentUiState, closeModalActionCreator());

    expect(newUiState).toStrictEqual(expectedUiState);
  });
});
