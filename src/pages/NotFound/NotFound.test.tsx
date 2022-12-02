import { screen } from "@testing-library/react";
import { renderWithProviders } from "../../test-utils/renderWithProvider";
import NotFound from "./NotFound";

describe("Given an error 404 page", () => {
  describe("When it is rendered in the screen", () => {
    test("Then it should return a text with 'error 404.' as heading", () => {
      renderWithProviders(<NotFound />);

      const expectedText = screen.queryByRole("heading", {
        level: 1,
        name: "error 404",
      });
      expect(expectedText).toBeInTheDocument();
    });
  });
});
