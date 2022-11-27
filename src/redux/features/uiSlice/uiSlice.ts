import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ShowModalActionPayload, UiState } from "../../../types/types";

const initialUiState: UiState = {
  modal: {
    text: "",
    showModal: false,
    isError: false,
  },
  isLoading: false,
};

const uiSlice = createSlice({
  name: "ui",
  initialState: initialUiState,
  reducers: {
    showModalError: (
      currentUiState,
      action: PayloadAction<ShowModalActionPayload>
    ) => ({
      ...currentUiState,
      modal: {
        text: action.payload.text,
        isError: action.payload.isError,
        showModal: true,
      },
    }),
    hiddenModal: (currentUiState) => ({
      ...currentUiState,
      modal: {
        text: "",
        showModal: false,
        isError: false,
      },
    }),

    setLoadinTrue: (currentUiState) => ({
      ...currentUiState,
      isLoading: true,
    }),
    setLoadingFalse: (currentUiState) => ({
      ...currentUiState,
      isLoading: false,
    }),
  },
});

export const uiReducer = uiSlice.reducer;

export const {
  showModalError: showModalActionCreator,
  hiddenModal: hiddenModalActionCreator,
  setLoadinTrue: setLoadingTrueActionCreator,
  setLoadingFalse: setLoadingFalseActionCreator,
} = uiSlice.actions;
