import { UserState } from "../../../types/types";
import { loginUserActionCreator, userReducer } from "./userSlice";

describe("Given an userReducer", () => {
  describe("When it receives its initial state and a new user with a login action", () => {
    test("Then it should return a state of an user logged with user credentials", () => {
      const newUser: UserState = {
        id: "",
        username: "",
        token: "",
        isLogged: true,
      };

      const expectedState: UserState = {
        ...newUser,
        isLogged: true,
      };

      const newState = userReducer(newUser, loginUserActionCreator(newUser));

      expect(newState).toStrictEqual(expectedState);
    });
  });
});
