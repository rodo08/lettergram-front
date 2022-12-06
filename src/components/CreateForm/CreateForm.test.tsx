import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import useLetter from "../../hooks/useLetter/useLetter";
import { renderWithProviders } from "../../test-utils/renderWithProvider";
import CreateForm from "./CreateForm";

jest.mock("../../hooks/useLetter/useLetter", () => {
  const createLetter = jest.fn();
  return () => ({ createLetter });
});

describe("Given a create form component", () => {
  const imageInputLabel = "add image's url";
  const titleInputLabel = "let's write a title";
  const descriptionInputLabel = "add a description";
  const locationInputLabel = "where's this coming from";
  const buttonText = "create letter";
  describe("When it's rendered", () => {
    test("Then it should show inputs for image, title, description and location; and a 'create letter button'", async () => {
      const { createLetter } = useLetter();

      renderWithProviders(<CreateForm />);

      const imageInput = screen.queryByRole("textbox", {
        name: imageInputLabel,
      });
      const titleInput = screen.queryByRole("textbox", {
        name: titleInputLabel,
      });
      const descriptionInput = screen.queryByRole("textbox", {
        name: descriptionInputLabel,
      });
      const locationInput = screen.queryByRole("textbox", {
        name: locationInputLabel,
      });
      const button = screen.queryByRole("button", {
        name: buttonText,
      })!;

      await userEvent.type(
        imageInput!,
        "https://i.blogs.es/d0b350/google-maps-go/1366_2000.webp"
      );
      await userEvent.type(titleInput!, "title");
      await userEvent.type(descriptionInput!, "description");
      await userEvent.type(locationInput!, "location");

      await userEvent.click(button);
      expect(createLetter).toHaveBeenCalled();
      expect(imageInput).toBeInTheDocument();
      expect(titleInput).toBeInTheDocument();
      expect(descriptionInput).toBeInTheDocument();
      expect(locationInput).toBeInTheDocument();
      expect(button).toBeInTheDocument();

      await userEvent.click(button);
    });
  });
});
