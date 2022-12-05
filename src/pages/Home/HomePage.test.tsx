import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import mockList from "../../hooks/mocks/mockList";
import { initialState, initialUiState } from "../../hooks/mocks/storeMock";
import { renderWithProviders } from "../../test-utils/renderWithProvider";
import HomePage from "./HomePage";

const mockDeleteLetter = jest.fn();
const mockLoadLetters = jest.fn();

jest.mock("../../hooks/useLetter/useLetter", () => () => ({
  deleteLetters: mockDeleteLetter,
  loadLetters: mockLoadLetters,
}));

describe("Given a HomePage component", () => {
  describe("When it is rendered", () => {
    test("Then it should display list of letters and a delete button", async () => {
      const labelText = "delete button";

      renderWithProviders(<HomePage />, {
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
});
