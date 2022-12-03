import { screen } from "@testing-library/react";
import { renderWithProviders } from "../../test-utils/renderWithProvider";
import Layout from "./Layout";

describe("Given a Layout component", () => {
  describe("When its rendered and receives the route '/'", () => {
    test("Then it should show a Header component", () => {
      const alternativeText = "logo-lettergram";

      renderWithProviders(<Layout />, { initialEntries: ["/"] });

      const image = screen.queryByRole("img", { name: alternativeText });

      expect(image).toBeInTheDocument();
    });
  });
});
