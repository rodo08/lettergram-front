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
      letters: [...action.payload],
    }),

    deleteLetters: (currentState, action: PayloadAction<string>) => ({
      ...currentState,
      letters: currentState.letters.filter(
        (letter) => letter.id !== action.payload
      ),
    }),
  },
});

export const {
  loadLetters: loadLettersActionCreator,
  deleteLetters: deleteLettersActionCreator,
} = letterSlice.actions;

export const lettersReducer = letterSlice.reducer;
