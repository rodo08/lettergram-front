import { screen } from "@testing-library/react";
import mockList from "../../hooks/mocks/mockList";
import { initialState, initialUiState } from "../../hooks/mocks/storeMock";
import { renderWithProviders } from "../../test-utils/renderWithProvider";
import LetterCardList from "./LetterCardList";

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
});
