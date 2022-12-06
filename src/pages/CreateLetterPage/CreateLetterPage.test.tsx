import { screen } from "@testing-library/react";
import { renderWithProviders } from "../../test-utils/renderWithProvider";
import CreateLetterPage from "./CreateLetterPage";

describe("Given a CreateLetterPage", () => {
  describe("When its rendered", () => {
    test("Then it should show a CreateLetterForm component with an 'add image's url' input", () => {
      const expectedText = "add image's url";

      renderWithProviders(<CreateLetterPage />);
      const imageInput = screen.queryByLabelText(expectedText);

      expect(imageInput).toBeInTheDocument();
    });
  });
});
