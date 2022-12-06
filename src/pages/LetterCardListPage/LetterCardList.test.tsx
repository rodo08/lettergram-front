import { screen } from "@testing-library/react";

import { renderWithProviders } from "../../test-utils/renderWithProvider";
import LetterCardListPage from "./LetterCardListPage";

describe("Given a LetterCardListPage", () => {
  describe("When it's rendered", () => {
    test("Then it should show a LetterCardList component with a text 'my letters' as heading", () => {
      renderWithProviders(<LetterCardListPage />);
      const expectedText = screen.queryByRole("heading", {
        level: 2,
        name: "my letters",
      });
      expect(expectedText).toBeInTheDocument();
    });
  });
});
