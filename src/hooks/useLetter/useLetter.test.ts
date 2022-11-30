import { renderHook } from "@testing-library/react";
import axios from "axios";
import { setLoadingTrueActionCreator } from "../../redux/features/uiSlice/uiSlice";
import ProviderWrapper from "../../test-utils/renderWithProvider";
import { mockInitialStore } from "../mocks/storeMock";
import useLetter from "./useLetter";

beforeEach(() => {
  jest.clearAllMocks();
});

const spyDispatch = jest.spyOn(mockInitialStore, "dispatch");

describe("Given the custom hook useLetter", () => {
  describe("When it's method loadLetter is invoked", () => {
    test("Then dispatch should be called with an error", async () => {
      const {
        result: {
          current: { loadLetters },
        },
      } = renderHook(() => useLetter(), {
        wrapper: ProviderWrapper,
      });

      await loadLetters();

      expect(spyDispatch).toBeCalled();
    });
  });
});

describe("Given a custom hook useLetter", () => {
  describe("When it's method loadLetter is invoked", () => {
    test("Then the dispatch should be called", async () => {
      const {
        result: {
          current: { loadLetters },
        },
      } = renderHook(() => useLetter(), {
        wrapper: ProviderWrapper,
      });

      axios.get = jest.fn().mockRejectedValue(new Error());
      await loadLetters();

      expect(spyDispatch).toHaveBeenCalledWith(setLoadingTrueActionCreator());
    });
  });
});
