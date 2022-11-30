import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Letter, LettersState } from "../../../types/letterTypes";

const initialLettersState: LettersState = {
  letters: [],
};

const letterSlice = createSlice({
  name: "Letter",
  initialState: initialLettersState,
  reducers: {
    loadLetters: (currentState, action: PayloadAction<Letter[]>) => ({
      ...currentState,
      letters: action.payload,
    }),
  },
});

export const { loadLetters: loadLettersActionCreator } = letterSlice.actions;
export const lettersReducer = letterSlice.reducer;
