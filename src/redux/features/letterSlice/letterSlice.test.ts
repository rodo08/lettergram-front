import mockLetterDelete from "../../../hooks/mocks/mockLetterDelete";
import mockList from "../../../hooks/mocks/mockList";
import { LettersState } from "../../../types/letterTypes";
import {
  deleteLettersActionCreator,
  lettersReducer,
  loadLettersActionCreator,
} from "./letterSlice";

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
  describe("When is invoked with deleteLetters and a letterId", () => {
    test("Then it should receive a list of letter without the letter with the provided letterId", () => {
      const mockedId = "6388c0b82557ea987e2dbcdd";
      const letterDeleter = deleteLettersActionCreator(mockedId);
      const expectedState = mockLetterDelete;
      const newLettersState = lettersReducer(mockList, letterDeleter);

      expect(newLettersState).toStrictEqual(expectedState);
    });
  });
});
