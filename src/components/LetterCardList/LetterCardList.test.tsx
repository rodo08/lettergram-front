import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import mockList from "../../hooks/mocks/mockList";
import { initialState, initialUiState } from "../../hooks/mocks/storeMock";
import { renderWithProviders } from "../../test-utils/renderWithProvider";
import LetterCardList from "./LetterCardList";
import {} from "../../hooks/useLetter/useLetter";

const mockDeleteLetter = jest.fn();
const mockLoadLetters = jest.fn();
const mockGetLetterById = jest.fn();

jest.mock("../../hooks/useLetter/useLetter", () => () => ({
  deleteLetters: mockDeleteLetter,
  loadLetters: mockLoadLetters,
  getLetterById: mockGetLetterById,
}));

describe("Given a LetterCardList", () => {
  describe("When it is rendered", () => {
    test("Then it should show a list of Letters", () => {
      renderWithProviders(<LetterCardList />, {
        preloadedState: {
          ui: initialUiState,
          user: initialState,
          letters: mockList,
        },
      });

      const expectedText = screen.queryByLabelText("my letters");

      expect(expectedText).toBeInTheDocument();
    });
  });

  describe("And when it's delete button is clicked", () => {
    test("Then deleLetters should be called", async () => {
      const labelText = "delete button";

      renderWithProviders(<LetterCardList />, {
        preloadedState: {
          ui: initialUiState,
          user: initialState,
          letters: mockList,
        },
      });

      const button = screen.queryAllByRole("button", {
        name: labelText,
      }) as HTMLButtonElement[];
      button[0].onclick = mockDeleteLetter;
      await userEvent.click(button[0]!);

      expect(button[0]).toBeInTheDocument();
      expect(mockDeleteLetter).toHaveBeenCalledWith(mockList.letters[0].id);
    });
  });

  describe("And when it's title button is clicked", () => {
    test("Then getLetterById should be called", async () => {
      const labelText = "First letter";

      renderWithProviders(<LetterCardList />, {
        preloadedState: {
          ui: initialUiState,
          user: initialState,
          letters: mockList,
        },
      });

      const button = screen.queryByRole("button", {
        name: labelText,
      }) as HTMLButtonElement[];
      await userEvent.click(button!);

      expect(button).toBeInTheDocument();
      expect(mockGetLetterById).toHaveBeenCalledWith(mockList.letters[0].id);
    });
  });
});
