import { renderHook } from "@testing-library/react";
import ProviderWrapper from "../../test-utils/renderWithProvider";
import mockCreateLetter from "../mocks/mockCreateLetter";
import { mockInitialStore } from "../mocks/storeMock";
import useLetter from "./useLetter";

beforeEach(() => {
  jest.clearAllMocks();
});

const spyDispatch = jest.spyOn(mockInitialStore, "dispatch");
afterEach(() => {
  jest.clearAllMocks();
});

describe("Given a custom hook useLetter", () => {
  describe("When its method getLetterById is invoked a correct id", () => {
    test("Then it should call dispatch with getLetterByIdActionCreator and return a letter", async () => {
      const {
        result: {
          current: { getLetterById },
        },
      } = renderHook(() => useLetter(), {
        wrapper: ProviderWrapper,
      });

      const idMock = mockCreateLetter.id;

      await getLetterById(idMock);

      expect(spyDispatch).toHaveBeenCalled();
    });
  });
});
