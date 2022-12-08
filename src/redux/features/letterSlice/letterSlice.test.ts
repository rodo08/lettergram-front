import mockCreateLetter from "../../../hooks/mocks/mockCreateLetter";
import mockLetterDelete from "../../../hooks/mocks/mockLetterDelete";
import mockList from "../../../hooks/mocks/mockList";
import { initialLettersState } from "../../../hooks/mocks/storeMock";
import { Letter, LettersState } from "../../../types/letterTypes";
import {
  createLetterActionCreator,
  deleteLettersActionCreator,
  getLetterByIdActionCreator,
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
        currentLetter: {} as Letter,
      };
      const expectedState: LettersState = {
        letters: letters,
        currentLetter: {} as Letter,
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

  describe("When it is invoked with createLetter", () => {
    test("Then it should get a list with a brand new letter", () => {
      const newLetter: Letter = {
        id: "6385cd4f2557ea987e2dbcd7",
        title: "First letter",
        description:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
        image:
          "https://m1.paperblog.com/i/647/6472849/banff-springs-hotel-hotel-lujo-el-parque-naci-L-MZt6ft.jpeg",
        location: "Banff, Alberta. Canada",
      };
      const action = createLetterActionCreator(newLetter);
      const expectedNewLetterList = {
        ...initialLettersState,
        letters: [...initialLettersState.letters, newLetter],
      };

      const newState = lettersReducer(initialLettersState, action);

      expect(newState).toStrictEqual(expectedNewLetterList);
    });
  });

  describe("When it is invoked with getLetterById", () => {
    test("Then it should receive a Letter", () => {
      const action = getLetterByIdActionCreator(mockCreateLetter);
      const expectedState = {
        ...initialLettersState,
        currentLetter: mockCreateLetter,
      };
      const newState = lettersReducer(initialLettersState, action);

      expect(newState).toStrictEqual(expectedState);
    });
  });
});
