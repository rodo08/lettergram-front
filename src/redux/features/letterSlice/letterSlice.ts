import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { Letter, LettersState } from "../../../types/letterTypes";

const initialLettersState: LettersState = {
  letters: [],
  currentLetter: {
    id: "",
    description: "",
    image: "",
    location: "",
    title: "",
  },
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

    createLetter: (initialLettersState, action: PayloadAction<Letter>) => ({
      ...initialLettersState,
      letters: [...initialLettersState.letters, action.payload],
    }),

    getLetterById: (
      currentState,
      action: PayloadAction<Letter>
    ): LettersState => ({
      ...currentState,
      currentLetter: { ...action.payload },
    }),
  },
});

export const {
  loadLetters: loadLettersActionCreator,
  deleteLetters: deleteLettersActionCreator,
  createLetter: createLetterActionCreator,
  getLetterById: getLetterByIdActionCreator,
} = letterSlice.actions;

export const lettersReducer = letterSlice.reducer;
