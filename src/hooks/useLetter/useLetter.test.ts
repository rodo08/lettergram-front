import { renderHook } from "@testing-library/react";
import axios from "axios";
import { deleteLettersActionCreator } from "../../redux/features/letterSlice/letterSlice";
import {
  setLoadingTrueActionCreator,
  showModalActionCreator,
} from "../../redux/features/uiSlice/uiSlice";
import ProviderWrapper from "../../test-utils/renderWithProvider";
import mockList from "../mocks/mockList";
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

describe("When its method deleteLEtter is invoked with an id", () => {
  test("Then dispatch should be called", async () => {
    const {
      result: {
        current: { deleteLetters },
      },
    } = renderHook(() => useLetter(), {
      wrapper: ProviderWrapper,
    });

    const id = "6388c3df08d4c054bd2e59e9";

    await deleteLetters(id);
    expect(spyDispatch).toHaveBeenNthCalledWith(
      1,
      deleteLettersActionCreator(id)
    );
    expect(spyDispatch).toHaveBeenNthCalledWith(
      2,
      showModalActionCreator({
        isError: false,
        text: "your letter has been deleted",
      })
    );
  });
});

/* Object {
-   "payload": "6388c3df08d4c054bd2e59e9",
-   "type": "Letter/deleteLetters",
+   "payload": Object {
+     "isError": true,
+     "text": "we couldn't delete any letter",
+   },
+   "type": "ui/showModalError",
  },*/

describe("When it's method deleteLetter is invoked and requests not delete letter", () => {
  test("Then it should invoke dispatch with showModalActionCreator with an error", async () => {
    const {
      result: {
        current: { deleteLetters },
      },
    } = renderHook(() => useLetter(), {
      wrapper: ProviderWrapper,
    });

    const { id: letterIdExpected } = mockList.letters[0];
    await deleteLetters(letterIdExpected as string);

    expect(spyDispatch).toHaveBeenCalledWith(
      showModalActionCreator({
        isError: true,
        text: "we couldn't delete any letter",
      })
    );
  });
});
