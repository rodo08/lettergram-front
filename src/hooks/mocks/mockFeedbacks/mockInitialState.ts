import { UiState, UserState } from "../../../types/types";

export const mockInitialState: UiState = {
  modal: {
    text: "",
    showModal: false,
    isError: false,
  },
  isLoading: false,
};

export const mockUserInitialState: UserState = {
  id: "",
  username: "",
  token: "",
  isLogged: false,
};
