import { UiState, UserState } from "../../types/types";
import { configureStore } from "@reduxjs/toolkit";
import { uiReducer } from "../../redux/features/uiSlice/uiSlice";
import { userReducer } from "../../redux/features/userSlice/userSlice";
import { store } from "../../redux/store";

const initialUiState: UiState = {
  modal: {
    text: "",
    showModal: false,
    isError: false,
  },
  isLoading: false,
};
export const initialState: UserState = {
  id: "",
  token: "",
  username: "",
  isLogged: false,
};

export const mockInitialStore: typeof store = configureStore({
  reducer: {
    ui: uiReducer,
    user: userReducer,
  },

  preloadedState: {
    ui: initialUiState,
    user: initialState,
  },
});
