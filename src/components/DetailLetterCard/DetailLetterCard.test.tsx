import { screen } from "@testing-library/react";
import { renderWithProviders } from "../../test-utils/renderWithProvider";
import DetailLetterCard from "./DetailLetterCard";

describe("Given a DetailLetterCard component", () => {
  describe("When it is rendered", () => {
    test("Then it should show an h2 text as heading", () => {
      const expectedHeading = "";

      renderWithProviders(<DetailLetterCard />);

      const detailLettertext = screen.queryByRole("heading", {
        level: 2,
        name: "",
      });

      expect(detailLettertext).toHaveTextContent(expectedHeading);
    });
  });
});
