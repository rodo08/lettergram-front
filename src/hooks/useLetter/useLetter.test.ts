import { act, renderHook, waitFor } from "@testing-library/react";
import axios from "axios";
import { deleteLettersActionCreator } from "../../redux/features/letterSlice/letterSlice";
import {
  setLoadingTrueActionCreator,
  showModalActionCreator,
} from "../../redux/features/uiSlice/uiSlice";
import ProviderWrapper from "../../test-utils/renderWithProvider";
import { Letter } from "../../types/letterTypes";
import { ShowModalActionPayload } from "../../types/types";
import mockCreateLetter from "../mocks/mockCreateLetter";
import mockList from "../mocks/mockList";
import { mockInitialStore } from "../mocks/storeMock";
import useLetter from "./useLetter";

beforeEach(() => {
  jest.clearAllMocks();
});

const spyDispatch = jest.spyOn(mockInitialStore, "dispatch");
afterEach(() => {
  jest.clearAllMocks();
});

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

  describe("When it's createLetter method is invoked with correct requirements", () => {
    test("Then it should call dispach with a modal with the text 'New Letter created!'", async () => {
      const {
        result: {
          current: { createLetter },
        },
      } = renderHook(() => useLetter(), {
        wrapper: ProviderWrapper,
      });
      const newLetter = mockCreateLetter;
      const modalPayload: ShowModalActionPayload = {
        isError: false,
        text: "New Letter created!",
      };
      await createLetter(newLetter);
      expect(spyDispatch).toHaveBeenCalledWith(
        showModalActionCreator(modalPayload)
      );
    });
  });

  describe("When it's createLetter method is invoked with incorrect requirements", () => {
    test("Then it should call dispach with a modal with the text 'there's something wrong with the letter'", async () => {
      const {
        result: {
          current: { createLetter },
        },
      } = renderHook(() => useLetter(), { wrapper: ProviderWrapper });

      const letter: Letter = {
        id: "6385cd4f2557ea987e2dbcd7",
        title: "First letter",
        description:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
        image:
          "https://m1.paperblog.com/i/647/6472849/banff-springs-hotel-hotel-lujo-el-parque-naci-L-MZt6ft.jpeg",
        location: "Banff, Alberta. Canada",
      };

      axios.post = jest.fn().mockRejectedValue(new Error());
      await createLetter(letter);

      const modalPayload = showModalActionCreator({
        isError: true,
        text: "there's something wrong with the letter",
      });

      expect(spyDispatch).toHaveBeenCalledWith(modalPayload);
    });
  });

  describe("When it's method getExperienceById is invoked and rejects it", () => {
    test("Then it should invoke dispatch with openModalActionCreator creator with text 'no se ha poddido encontrar la experiencia'", async () => {
      const {
        result: {
          current: { getLetterById },
        },
      } = renderHook(() => useLetter(), {
        wrapper: ProviderWrapper,
      });
      const idMock = mockCreateLetter.id;
      const feedbackPayload = {
        isError: true,
        text: "we couldn't access to any letter",
      };

      await act(async () => await getLetterById(idMock!));
      await waitFor(() =>
        expect(spyDispatch).toHaveBeenCalledWith(
          showModalActionCreator(feedbackPayload)
        )
      );
    });
  });
});
