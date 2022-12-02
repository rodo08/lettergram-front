import { renderHook, waitFor } from "@testing-library/react";
import ProviderWrapper from "../../test-utils/renderWithProvider";
import { mockInitialStore } from "../mocks/storeMock";
import { showModalActionCreator } from "../../redux/features/uiSlice/uiSlice";
import { JwtCustomPayload, UserRegisterData } from "../../types/types";
import { act } from "react-dom/test-utils";
import useUser from "./useUser";

jest.mock("jwt-decode", () => {
  return () =>
    ({ username: userMock.username, id: userMock.id } as JwtCustomPayload);
});

const spyDispatch = jest.spyOn(mockInitialStore, "dispatch");

const userMock = {
  id: "987654321",
  username: "rodrigo",
  password: "123456",
};

describe("Given the custom hook useUser", () => {
  describe("When it's method registerUser is invoked with username: 'rodrigo', password: '123456' and email: rodrigo@rodrigo.com", () => {
    test("Then dispatch should call showModalActionCreator with the text: 'Register completed! welcome to lettergram!'", async () => {
      const {
        result: {
          current: { registerUser },
        },
      } = renderHook(() => useUser(), {
        wrapper: ProviderWrapper,
      });

      const user: UserRegisterData = {
        username: "rodrigo",
        password: "123456",
        email: "rodrigo@rodrigo.com",
      };

      const actionPayload = {
        isError: false,
        text: "Register completed! welcome to lettergram!",
      };

      const newUser = user;

      await registerUser(newUser);

      expect(spyDispatch).toHaveBeenCalledWith(
        showModalActionCreator(actionPayload)
      );
    });
  });

  describe("when its method registerUser is invoked with username 'rodrigo', which already in the database", () => {
    test("Then it should call dispatch function showModalActionCreator with isError as true and the text: 'user already exists'", async () => {
      const expectedActionCalled = showModalActionCreator({
        isError: true,
        text: "It's not possible to register",
      });

      const {
        result: { current },
      } = renderHook(() => useUser(), {
        wrapper: ProviderWrapper,
      });

      const newUser: UserRegisterData = {
        username: "rodrigo",
        password: "123456",
        email: "rodrigo@rodrigo.com",
      };

      await act(() => {
        current.registerUser(newUser);
      });

      await waitFor(() => {
        expect(spyDispatch).toHaveBeenCalledWith(expectedActionCalled);
      });
    });
  });
});
