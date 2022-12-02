import { screen } from "@testing-library/react";
import { mockSuccessFeedback } from "../../hooks/mocks/mockFeedbacks/mockFeedbacks";
import { mockUserInitialState } from "../../hooks/mocks/mockFeedbacks/mockInitialState";
import { initialLettersState } from "../../hooks/mocks/storeMock";
import { renderWithProviders } from "../../test-utils/renderWithProvider";
import App from "./App";

describe("Given an App component", () => {
  describe("When is rendered and isOpen state is true and isError state is false", () => {
    test("Then it should show a Feedback component with feedback success text 'Good'", () => {
      const feedbackSuccess = "Good!";

      renderWithProviders(<App />, {
        preloadedState: {
          ui: mockSuccessFeedback,
          user: mockUserInitialState,
          letters: initialLettersState,
        },
      });

      const feedback = screen.queryByText(feedbackSuccess);

      expect(feedback).toBeInTheDocument();
    });
  });
});
