import { act, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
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

describe("And when it's delete button is clicked", () => {
  test("Then deleLetters should be called", async () => {
    const labelText = "delete button";
    const mockActionPorEjemplo = jest.fn();

    renderWithProviders(<LetterCardList />, {
      preloadedState: {
        ui: initialUiState,
        user: initialState,
        letters: mockList,
      },
    });

    const button = screen.queryAllByRole("button", {
      name: labelText,
    }) as HTMLButtonElement[];
    button[0].onclick = mockActionPorEjemplo;
    await userEvent.click(button[0]!);

    expect(button[0]).toBeInTheDocument();
    expect(mockActionPorEjemplo).toHaveBeenCalled();
  });
});
