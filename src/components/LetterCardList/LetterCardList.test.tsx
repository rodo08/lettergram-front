import { screen } from "@testing-library/react";
import mockLetterCardList from "../../hooks/mocks/mockLetterList";
import mockList from "../../hooks/mocks/mockList";
import { initialState, initialUiState } from "../../hooks/mocks/storeMock";
import { renderWithProviders } from "../../test-utils/renderWithProvider";
import LetterCardList from "./LetterCardList";

describe("Given a LetterCardList", () => {
  describe("When it is rendered", () => {
    test("Then it should show a list of Letters", () => {
      renderWithProviders(<LetterCardList letters={mockLetterCardList} />, {
        preloadedState: {
          ui: initialUiState,
          user: initialState,
          letters: mockList,
        },
      });

      const expectedText = screen.queryByRole("heading", {
        level: 2,
        name: "my letters",
      });

      expect(expectedText).toBeInTheDocument();
    });
  });
});
