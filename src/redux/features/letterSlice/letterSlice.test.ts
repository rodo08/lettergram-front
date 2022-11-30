import { LettersState } from "../../../types/letterTypes";
import { lettersReducer, loadLettersActionCreator } from "./letterSlice";

describe("Given a letterSlice", () => {
  describe("When it receives an action creator 'loadLetters'", () => {
    test("Then it should return an array with letters", () => {
      const letters = [
        {
          id: "8",
          title: "lorem ipsum",
          description: "",
          image: "",
          location: "",
        },
        {
          id: "9",
          title: "ipsum lorem",
          description: "",
          image: "",
          location: "",
        },
      ];

      const initialState: LettersState = {
        letters: [],
      };
      const expectedState: LettersState = {
        letters: letters,
      };

      const expectLoadLetter = lettersReducer(
        initialState,
        loadLettersActionCreator(letters)
      );

      expect(expectLoadLetter).toStrictEqual(expectedState);
    });
  });
});
