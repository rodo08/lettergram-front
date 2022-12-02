import { UiState } from "../../../types/types";

export const mockSuccessFeedback: UiState = {
  modal: {
    text: "Good!",
    showModal: true,
    isError: false,
  },
  isLoading: true,
};

export const mockErrorFeedback: UiState = {
  modal: {
    text: "Bad!",
    showModal: false,
    isError: true,
  },
  isLoading: false,
};
