import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import Header from "./Header";

describe("Given a component Header", () => {
  describe("When it is rendered", () => {
    test("Then it should return an image with the alternative text 'logo-lettergram'", () => {
      const alternativeText = "logo-lettergram";

      render(
        <BrowserRouter>
          <Header />
        </BrowserRouter>
      );
      const image = screen.queryByRole("img", { name: alternativeText });

      expect(image).toBeInTheDocument();
    });
  });
});
